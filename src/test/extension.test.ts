import * as assert from 'assert';

import * as vscode from 'vscode';
import { createCompletionItems } from '../extension';

suite('Extension Test Suite', () => {
	test('uses valid snippets for strings and built-in functions', async () => {
		const document = await vscode.workspace.openTextDocument({ language: 'glue', content: '' });
		const items = createCompletionItems(document);
		const stringItem = items.find(item => item.label === 'string');
		const equalsItem = items.find(item => item.label === 'equals');

		assert.strictEqual(stringItem?.insertText?.toString(), 'string ${1:variableName} = "${2:value}";');
		assert.strictEqual(equalsItem?.insertText?.toString(), 'equals(${1:str1}, ${2:str2});');
	});

	test('suggests Glue nullable, pointer, and array declarations', async () => {
		const document = await vscode.workspace.openTextDocument({ language: 'glue', content: '' });
		const items = createCompletionItems(document);

		assert.strictEqual(items.find(item => item.label === 'int?')?.insertText?.toString(), 'int? ${1:variableName} = nulo;');
		assert.strictEqual(items.find(item => item.label === 'Ptr')?.insertText?.toString(), 'Ptr<${1:int}> ${2:pointerName} = &${3:value};');
		assert.strictEqual(items.find(item => item.label === 'NuloPtr')?.insertText?.toString(), 'NuloPtr<${1:int}> ${2:pointerName} = nulo;');
		assert.ok(items.some(item => item.label === 'array'));
	});

	test('suggests for and while loops with an incrementing counter', async () => {
		const document = await vscode.workspace.openTextDocument({ language: 'glue', content: '' });
		const items = createCompletionItems(document);

		assert.strictEqual(items.find(item => item.label === 'for')?.insertText?.toString(), 'for (int i = 0; i < ${1:10}; ) {\n\ti = i + 1;\n\t$0\n}');
		assert.strictEqual(items.find(item => item.label === 'while')?.insertText?.toString(), 'int i = 0;\nwhile (i < ${1:10}) {\n\ti = i + 1;\n\t$0\n}');
	});

	test('suggests user-defined functions and variables but ignores comments and strings', async () => {
		const document = await vscode.workspace.openTextDocument({
			language: 'glue',
			content: [
				'int count = 0;',
				'// int ghost = 1;',
				'string text = "int hidden = 2;";',
				'/*g int blocked = 3; g*/',
				'func int calculate(int amount, string label) {',
				'    return amount;',
				'}'
			].join('\n')
		});
		const items = createCompletionItems(document);
		const labels = items.map(item => item.label);
		const functionItem = items.find(item => item.label === 'calculate');

		assert.ok(labels.includes('count'));
		assert.ok(labels.includes('calculate'));
		assert.ok(!labels.includes('ghost'));
		assert.ok(!labels.includes('hidden'));
		assert.ok(!labels.includes('blocked'));
		assert.strictEqual(functionItem?.insertText?.toString(), 'calculate(${1:amount}, ${2:label});');
	});
});
