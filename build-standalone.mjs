#!/usr/bin/env node

/**
 * 构建独立的 HTML 文件
 * 使用本地构建的库文件，内联到 HTML 中，完全离线可用
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * 构建独立的 HTML 文件
 */
async function buildStandalone() {
    console.log('🚀 开始构建独立 HTML 文件...\n');

    try {
        // 检查必要文件是否存在
        const requiredFiles = [
            'dist/index.mjs',
            'node_modules/marked/lib/marked.esm.js',
            'online-tool.html'
        ];

        for (const file of requiredFiles) {
            try {
                await fs.access(path.join(__dirname, file));
            } catch {
                console.error(`❌ 找不到文件: ${file}`);
                if (file.startsWith('dist/')) {
                    console.log('💡 请先运行构建命令: pnpm run build');
                } else if (file.startsWith('node_modules/')) {
                    console.log('💡 请先安装依赖: pnpm install');
                }
                console.log('');
                process.exit(1);
            }
        }

        // 读取原始 HTML
        console.log('📄 读取 HTML 模板...');
        const htmlTemplate = await fs.readFile(
            path.join(__dirname, 'online-tool.html'),
            'utf-8'
        );

        // 读取本地构建的 markdown-docx
        console.log('📦 读取本地 markdown-docx 库...');
        const markdownDocxCode = await fs.readFile(
            path.join(__dirname, 'dist/index.mjs'),
            'utf-8'
        );

        // 读取本地 marked 库
        console.log('📦 读取本地 marked 库...');
        const markedCode = await fs.readFile(
            path.join(__dirname, 'node_modules/marked/lib/marked.esm.js'),
            'utf-8'
        );

        console.log('\n🔧 生成独立 HTML...');

        // 提取原始的应用代码
        const scriptMatch = htmlTemplate.match(/<script type="module">([\s\S]*?)<\/script>/);
        if (!scriptMatch) {
            throw new Error('无法找到应用代码');
        }

        let appScript = scriptMatch[1];
        // 移除 import 语句，因为我们将直接内联库代码
        appScript = appScript.replace(/^\s*import.*?from.*?;?\s*$/gm, '');

        // 创建独立的 HTML
        const standaloneHtml = htmlTemplate
            // 移除 importmap
            .replace(/<script type="importmap">[\s\S]*?<\/script>\s*\n/, '')
            // 替换模块脚本为内联代码
            .replace(
                /<script type="module">[\s\S]*?<\/script>/,
                `<script type="module">
// ============================================
// 内联依赖库（自动生成，无需网络连接）
// ============================================
// 生成时间: ${new Date().toISOString()}
// markdown-docx 版本: ${JSON.parse(await fs.readFile(path.join(__dirname, 'package.json'), 'utf-8')).version}
// ============================================

// marked 库
${markedCode}

// markdown-docx 库（本地构建）
${markdownDocxCode}

// ============================================
// 应用代码
// ============================================
${appScript}
</script>`
            )
            // 添加离线版本标记
            .replace(
                '<title>Markdown to DOCX 在线转换工具</title>',
                '<title>Markdown to DOCX 转换工具（离线版）</title>'
            )
            .replace(
                '<h1>📝 Markdown to DOCX 转换工具</h1>',
                '<h1>📝 Markdown to DOCX 转换工具</h1>\n            <p style="font-size: 0.9em; opacity: 0.8;">离线版本 - 无需网络连接</p>'
            );

        // 写入文件
        const outputPath = path.join(__dirname, 'online-tool-standalone.html');
        await fs.writeFile(outputPath, standaloneHtml, 'utf-8');

        console.log('\n✅ 构建完成！');
        console.log(`📄 文件位置: ${outputPath}`);

        const stats = await fs.stat(outputPath);
        console.log(`📊 文件大小: ${(stats.size / 1024).toFixed(2)} KB`);
        console.log('\n💡 现在你可以直接打开这个 HTML 文件使用，无需网络连接！');
        console.log('   文件包含了所有必要的依赖，可以在任何浏览器中离线使用。\n');

    } catch (error) {
        console.error('\n❌ 构建失败:', error.message);
        if (process.env.DEBUG) {
            console.error(error.stack);
        }
        process.exit(1);
    }
}

buildStandalone();
