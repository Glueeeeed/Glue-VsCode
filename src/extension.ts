import * as vscode from 'vscode';

interface CompletionDefinition {
	label: string;
	kind: vscode.CompletionItemKind;
	insertText: string;
	detail: string;
}

class GlueSnippetString extends vscode.SnippetString {
	constructor(value: string) {
		super(value);
	}

	toString(): string {
		return this.value;
	}
}

const completionDefinitions: CompletionDefinition[] = [
	{ label: 'int', kind: vscode.CompletionItemKind.Keyword, insertText: 'int ${1:variableName} = ${2:0};', detail: 'Variable declaration' },
	{ label: 'alloc', kind: vscode.CompletionItemKind.Function, insertText: 'alloc<${1:type}>(${2:size});', detail: 'Allocation memory' },
	{ label: 'move', kind: vscode.CompletionItemKind.Function, insertText: 'move(${1:ownedPtr});', detail: 'Move Ownership' },
	{ label: 'OwnedPtr', kind: vscode.CompletionItemKind.Function, insertText: 'OwnedPtr<${1:int}> ${2:pointerName} = alloc<${3:type}>(${4:size}); ', detail: 'Nullable pointer with ownership' },
	{ label: 'capacity', kind: vscode.CompletionItemKind.Function, insertText: 'capacity(${1:array});', detail: 'Array capacity' },
	{ label: 'borrow', kind: vscode.CompletionItemKind.Function, insertText: 'borrow(${1:ownedPtr});', detail: 'Borrow Ownership' },
	{ label: 'length', kind: vscode.CompletionItemKind.Function, insertText: 'borrow(${1:ownedPtr});', detail: 'String length' },
	{ label: 'byte', kind: vscode.CompletionItemKind.Keyword, insertText: 'byte ${1:variableName} = ${2:0};', detail: 'Variable declaration' },
	{ label: 'small', kind: vscode.CompletionItemKind.Keyword, insertText: 'small ${1:variableName} = ${2:0};', detail: 'Variable declaration' },
	{ label: 'long', kind: vscode.CompletionItemKind.Keyword, insertText: 'long ${1:variableName} = ${2:0};', detail: 'Variable declaration' },
	{ label: 'huge', kind: vscode.CompletionItemKind.Keyword, insertText: 'huge ${1:variableName} = ${2:0};', detail: 'Variable declaration' },
	{ label: 'float', kind: vscode.CompletionItemKind.Keyword, insertText: 'float ${1:variableName} = ${2:0.0}f;', detail: 'Variable declaration' },
	{ label: 'double', kind: vscode.CompletionItemKind.Keyword, insertText: 'double ${1:variableName} = ${2:0.0};', detail: 'Variable declaration' },
	{ label: 'bool', kind: vscode.CompletionItemKind.Keyword, insertText: 'bool ${1:variableName} = ${2:true};', detail: 'Variable declaration' },
	{ label: 'boolean', kind: vscode.CompletionItemKind.Keyword, insertText: 'boolean ${1:variableName} = ${2:true};', detail: 'Variable declaration' },
	{ label: 'string', kind: vscode.CompletionItemKind.Keyword, insertText: 'string ${1:variableName} = "${2:value}";', detail: 'Variable declaration' },
	{ label: 'byte?', kind: vscode.CompletionItemKind.TypeParameter, insertText: 'byte? ${1:variableName} = nulo;', detail: 'Nullable byte declaration' },
	{ label: 'small?', kind: vscode.CompletionItemKind.TypeParameter, insertText: 'small? ${1:variableName} = nulo;', detail: 'Nullable small declaration' },
	{ label: 'int?', kind: vscode.CompletionItemKind.TypeParameter, insertText: 'int? ${1:variableName} = nulo;', detail: 'Nullable int declaration' },
	{ label: 'long?', kind: vscode.CompletionItemKind.TypeParameter, insertText: 'long? ${1:variableName} = nulo;', detail: 'Nullable long declaration' },
	{ label: 'huge?', kind: vscode.CompletionItemKind.TypeParameter, insertText: 'huge? ${1:variableName} = nulo;', detail: 'Nullable huge declaration' },
	{ label: 'float?', kind: vscode.CompletionItemKind.TypeParameter, insertText: 'float? ${1:variableName} = nulo;', detail: 'Nullable float declaration' },
	{ label: 'double?', kind: vscode.CompletionItemKind.TypeParameter, insertText: 'double? ${1:variableName} = nulo;', detail: 'Nullable double declaration' },
	{ label: 'string?', kind: vscode.CompletionItemKind.TypeParameter, insertText: 'string? ${1:variableName} = nulo;', detail: 'Nullable string declaration' },
	{ label: 'Ptr', kind: vscode.CompletionItemKind.Class, insertText: 'Ptr<${1:int}> ${2:pointerName} = &${3:value};', detail: 'Non-nullable pointer type' },
	{ label: 'NuloPtr', kind: vscode.CompletionItemKind.Class, insertText: 'NuloPtr<${1:int}> ${2:pointerName} = nulo;', detail: 'Nullable pointer type' },
	{ label: 'array', kind: vscode.CompletionItemKind.Snippet, insertText: 'int[${1:3}] ${2:values} = {${3:0}};', detail: 'Fixed-size array declaration' },
	{ label: 'true', kind: vscode.CompletionItemKind.Constant, insertText: 'true', detail: 'Boolean literal' },
	{ label: 'false', kind: vscode.CompletionItemKind.Constant, insertText: 'false', detail: 'Boolean literal' },
	{ label: 'nulo', kind: vscode.CompletionItemKind.Constant, insertText: 'nulo', detail: 'Null literal' },
	{ label: 'const', kind: vscode.CompletionItemKind.Keyword, insertText: 'const ${1:int} ${2:variableName} = ${3:value};', detail: 'Immutable variable declaration' },
	{ label: 'sticky', kind: vscode.CompletionItemKind.Keyword, insertText: 'sticky ${1:int} ${2:variableName} = ${3:value};', detail: 'Single-reassignment variable declaration' },
	{ label: 'func', kind: vscode.CompletionItemKind.Keyword, insertText: 'func ${1:int} ${2:functionName}(${3}) {\n\t$0\n}', detail: 'Function declaration' },
	{ label: 'fm', kind: vscode.CompletionItemKind.Keyword, insertText: 'func ${1:int} ${2:main}(${3}) {\n\t return 0; $0\n}', detail: 'Function main' },
	{ label: 'if', kind: vscode.CompletionItemKind.Keyword, insertText: 'if (${1:condition}) {\n\t$0\n}', detail: 'Conditional block' },
	{ label: 'else', kind: vscode.CompletionItemKind.Keyword, insertText: 'else {\n\t$0\n}', detail: 'Alternative branch' },
	{ label: 'for', kind: vscode.CompletionItemKind.Keyword, insertText: 'int i = 0;\nwhile (i < ${1:10}) {\n\ti = i + 1;\n\t$0\n}', detail:  'Loop with counter' },
	{ label: 'while', kind: vscode.CompletionItemKind.Keyword, insertText: 'int i = 0;\nwhile (i < ${1:10}) {\n\ti = i + 1;\n\t$0\n}', detail: 'Loop with counter' },
	{ label: 'import', kind: vscode.CompletionItemKind.Keyword, insertText: 'import ${1:core};', detail: 'Import a Glue module' },
	{ label: 'externo', kind: vscode.CompletionItemKind.Keyword, insertText: 'externo func ${1:int} ${2:functionName}(${3});', detail: 'External function declaration' },
	{ label: 'privado', kind: vscode.CompletionItemKind.Keyword, insertText: 'privado func ${1:int} ${2:functionName}(${3}) {\n\t$0\n}', detail: 'Private function declaration' },
	{ label: 'return', kind: vscode.CompletionItemKind.Keyword, insertText: 'return ${1:value};', detail: 'Return from a function' },
	{ label: 'sigue', kind: vscode.CompletionItemKind.Keyword, insertText: 'sigue;', detail: 'Continue statement' },
	{ label: 'fin', kind: vscode.CompletionItemKind.Keyword, insertText: 'fin;', detail: 'Loop exit statement' },
	{ label: 'sino', kind: vscode.CompletionItemKind.Keyword, insertText: 'sino', detail: 'Alternative branch keyword' },
	{ label: 'shout', kind: vscode.CompletionItemKind.Function, insertText: 'shout(${1:value});', detail: 'Built-in output function' },
	{ label: 'shin', kind: vscode.CompletionItemKind.Function, insertText: 'shin()', detail: 'Built-in input function' },
	{ label: 'buffin', kind: vscode.CompletionItemKind.Function, insertText: 'shin()', detail: 'Built-in input function with custom buffer' },
	{ label: 'random', kind: vscode.CompletionItemKind.Function, insertText: 'random(${1:min}, ${2:max})', detail: 'Built-in random number function' },
	{ label: 'equals', kind: vscode.CompletionItemKind.Function, insertText: 'equals(${1:str1}, ${2:str2});', detail: 'Core library function' },
	{ label: 'isNumeric', kind: vscode.CompletionItemKind.Function, insertText: 'isNumeric(${1:value})', detail: 'Core library function' },
	{ label: 'toInt', kind: vscode.CompletionItemKind.Function, insertText: 'toInt(${1:value})', detail: 'Core library function' },
	{ label: 'toDouble', kind: vscode.CompletionItemKind.Function, insertText: 'toDouble(${1:value})', detail: 'Core library function' },
	{ label: 'toFloat', kind: vscode.CompletionItemKind.Function, insertText: 'toFloat(${1:value})', detail: 'Core library function' },
	{ label: 'isNulo', kind: vscode.CompletionItemKind.Function, insertText: 'isNulo(${1:value})', detail: 'Core library function' },
	{ label: 'noNulo', kind: vscode.CompletionItemKind.Function, insertText: 'noNulo(${1:value})', detail: 'Core library function' },
	{ label: 'getReason', kind: vscode.CompletionItemKind.Function, insertText: 'getReason(${1:value})', detail: 'Core library function' },
	{ label: 'abortar', kind: vscode.CompletionItemKind.Function, insertText: 'abortar(${1:message});', detail: 'Core library function' },
];

function maskCommentsAndStrings(text: string): string {
	const characters = [...text];
	let state: 'code' | 'lineComment' | 'blockComment' | 'string' = 'code';

	for (let index = 0; index < characters.length; index++) {
		const current = characters[index];
		const next = characters[index + 1];

		if (state === 'lineComment') {
			if (current === '\n') {
				state = 'code';
			} else {
				characters[index] = ' ';
			}
			continue;
		}

		if (state === 'blockComment') {
			if (current === 'g' && next === '*' && characters[index + 2] === '/') {
				characters[index] = ' ';
				characters[index + 1] = ' ';
				characters[index + 2] = ' ';
				state = 'code';
				index += 2;
			} else if (current !== '\n') {
				characters[index] = ' ';
			}
			continue;
		}

		if (state === 'string') {
			if (current === '\\') {
				characters[index] = ' ';
				if (next !== undefined && next !== '\n') {
					characters[index + 1] = ' ';
					index++;
				}
			} else if (current === '"') {
				characters[index] = ' ';
				state = 'code';
			} else if (current !== '\n') {
				characters[index] = ' ';
			}
			continue;
		}

		if (current === '/' && next === '/') {
			characters[index] = ' ';
			characters[index + 1] = ' ';
			state = 'lineComment';
			index++;
		} else if (current === '/' && next === '*' && characters[index + 2] === 'g') {
			characters[index] = ' ';
			characters[index + 1] = ' ';
			characters[index + 2] = ' ';
			state = 'blockComment';
			index += 2;
		} else if (current === '"') {
			characters[index] = ' ';
			state = 'string';
		}
	}

	return characters.join('');
}

export function createCompletionItems(document: vscode.TextDocument): vscode.CompletionItem[] {
	const items = completionDefinitions.map(definition => {
		const item = new vscode.CompletionItem(definition.label, definition.kind);
		item.insertText = new GlueSnippetString(definition.insertText);
		item.detail = definition.detail;
		return item;
	});
	const existingLabels = new Set(items.map(item => item.label));
	const source = maskCommentsAndStrings(document.getText());

	const functionPattern = /\b(?:privado\s+|externo\s+)?func\s+(?:(?:[A-Za-z_]\w*(?:\s*<[^>]+>)?\??)\s+)?([A-Za-z_]\w*)\s*\(([^)]*)\)/g;
	for (const match of source.matchAll(functionPattern)) {
		const name = match[1];
		if (existingLabels.has(name)) {
			continue;
		}

		const parameters = match[2].trim()
			? match[2].split(',').map(parameter => parameter.trim().match(/([A-Za-z_]\w*)\s*$/)?.[1]).filter((parameter): parameter is string => parameter !== undefined)
			: [];
		const argumentsSnippet = parameters.map((parameter, index) => `\u0024{${index + 1}:${parameter}}`).join(', ');
		const item = new vscode.CompletionItem(name, vscode.CompletionItemKind.Function);
		item.insertText = new GlueSnippetString(`${name}(${argumentsSnippet});`);
		item.detail = 'User-defined function';
		items.push(item);
		existingLabels.add(name);
	}

	const variablePattern = /\b(?:(?:const|sticky)\s+)?(?:[A-Za-z_]\w*(?:\s*<[^>]+>)?\??(?:\s*\[\s*\d+\s*\])?)\s+([A-Za-z_]\w*)\s*=/g;
	for (const match of source.matchAll(variablePattern)) {
		const name = match[1];
		if (existingLabels.has(name)) {
			continue;
		}

		const item = new vscode.CompletionItem(name, vscode.CompletionItemKind.Variable);
		item.insertText = name;
		item.detail = 'Variable';
		items.push(item);
		existingLabels.add(name);
	}

	return items;
}

export function activate(context: vscode.ExtensionContext) {
	const diagnosticCollection = vscode.languages.createDiagnosticCollection('glue');
	context.subscriptions.push(diagnosticCollection);

	// Code completion provider
	const completionProvider = vscode.languages.registerCompletionItemProvider('glue', {
		provideCompletionItems(document: vscode.TextDocument) {
			return createCompletionItems(document);
		}
	}, '.', ' ', '(', ',');

	context.subscriptions.push(completionProvider);

	function validateDocument(document: vscode.TextDocument) {
		if (document.languageId !== 'glue') {
			return;
		}

		const diagnostics: vscode.Diagnostic[] = [];

		for (let i = 0; i < document.lineCount; i++) {
			const line = document.lineAt(i);
			const trimmed = line.text.trim();

			if (trimmed.length === 0 || trimmed.startsWith('//')) {
				continue;
			}

			if (
				!trimmed.endsWith('{') &&
				!trimmed.endsWith('}') &&
				!trimmed.endsWith(';') &&
				(trimmed.startsWith('int ') || trimmed.startsWith('return') || trimmed.startsWith('shout') || trimmed.startsWith('random'))
			) {
				const range = new vscode.Range(
					i,
					Math.max(0, line.text.length - 1),
					i,
					line.text.length
				);
				diagnostics.push(new vscode.Diagnostic(
					range,
					'Syntax error: Expected `;` at the end of the line',
					vscode.DiagnosticSeverity.Error
				));
			}


			if (trimmed.includes('func')) {
				if (/\bvoid\b/.test(trimmed)) {
					const voidIndex = line.text.indexOf('void');
					const range = new vscode.Range(i, voidIndex, i, voidIndex + 4);
					diagnostics.push(new vscode.Diagnostic(
						range,
						'Syntax error: The `void` keyword is not allowed. A function without a specified type (e.g., `func test()`) is implicitly `void`.',
						vscode.DiagnosticSeverity.Error
					));
				}

				if (/\bmain\s*\(/.test(trimmed)) {
					const mainIndex = line.text.indexOf('main');

					if (!/\bfunc\s+int\s+main\s*\(/.test(trimmed)) {
						const range = new vscode.Range(i, mainIndex, i, mainIndex + 4);
						diagnostics.push(new vscode.Diagnostic(
							range,
							'Syntax error: The `main` function must specifically return an `int` type (`func int main()`).',
							vscode.DiagnosticSeverity.Error
						));
					}


					let hasReturnZero = false;
					let depth = 0;
					let blockStarted = false;

					for (let j = i; j < document.lineCount; j++) {
						const blockLine = document.lineAt(j).text;

						if (blockLine.includes('{')) {
							depth += (blockLine.match(/\{/g) || []).length;
							blockStarted = true;
						}

						if (blockStarted && /\breturn\s+\d+\s*;/.test(blockLine)) {
							hasReturnZero = true;
						}

						if (blockLine.includes('}')) {
							depth -= (blockLine.match(/\}/g) || []).length;
							if (depth <= 0 && blockStarted) {
								break;
							}
						}
					}

					if (!hasReturnZero) {
						const range = new vscode.Range(i, mainIndex, i, mainIndex + 4);
						diagnostics.push(new vscode.Diagnostic(
							range,
							'Syntax error: The `main` function block must contain `return 0;`.',
							vscode.DiagnosticSeverity.Error
						));
					}
				}
			}

			const intDeclarationMatch = line.text.match(/\bint\s+([a-zA-Z_]\w*)(\s*=\s*;|\s*;)/);
			if (intDeclarationMatch) {
				const startChar = line.text.indexOf(intDeclarationMatch[0]);
				const range = new vscode.Range(
					i,
					startChar,
					i,
					startChar + intDeclarationMatch[0].length
				);
				diagnostics.push(new vscode.Diagnostic(
					range,
					'Syntax error: An `int` variable must be initialized with a value (e.g., `int x = 0;`).',
					vscode.DiagnosticSeverity.Error
				));
			}

			const shoutMatch = line.text.match(/\bshout\s*\(([^)]*)\)/);
			if (shoutMatch) {
				const argsContent = shoutMatch[1];
				const shoutStartIndex = line.text.indexOf(shoutMatch[0]);



				if (argsContent.trim().length === 0) {
					const range = new vscode.Range(
						i,
						shoutStartIndex,
						i,
						shoutStartIndex + shoutMatch[0].length
					);
					diagnostics.push(new vscode.Diagnostic(
						range,
						'Syntax error: The `shout` function requires at least one argument.',
						vscode.DiagnosticSeverity.Error
					));
				}
			}

			const randomMatch = line.text.match(/\brandom\s*\(([^)]*)\)/);
			if (randomMatch) {
				const argsContent = randomMatch[1].trim();
				const randomStartIndex = line.text.indexOf(randomMatch[0]);

				const args = argsContent.length > 0
					? argsContent.split(',').map(arg => arg.trim())
					: [];

				if (args.length !== 2) {
					const range = new vscode.Range(
						i,
						randomStartIndex,
						i,
						randomStartIndex + randomMatch[0].length
					);
					diagnostics.push(new vscode.Diagnostic(
						range,
						`Syntax error: The \`random\` function requires exactly 2 arguments (e.g., random(1, 2)), but ${args.length} provided.`,
						vscode.DiagnosticSeverity.Error
					));
				}
			}
		}

		diagnosticCollection.set(document.uri, diagnostics);
	}

	context.subscriptions.push(
		vscode.workspace.onDidOpenTextDocument((doc) => validateDocument(doc)),
		vscode.workspace.onDidSaveTextDocument((doc) => validateDocument(doc)),
		vscode.workspace.onDidChangeTextDocument((event) => validateDocument(event.document)),
		vscode.workspace.onDidCloseTextDocument((doc) => diagnosticCollection.delete(doc.uri))
	);

	if (vscode.window.activeTextEditor) {
		validateDocument(vscode.window.activeTextEditor.document);
	}
}

export function deactivate() {}