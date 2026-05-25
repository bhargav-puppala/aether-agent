function isDigit(character: string) {
  return character >= '0' && character <= '9';
}

function formatNumber(value: number) {
  return Number.isInteger(value) ? value.toString() : Number.parseFloat(value.toFixed(10)).toString();
}

function tokenize(expression: string) {
  const tokens: string[] = [];
  let index = 0;

  while (index < expression.length) {
    const current = expression[index];

    if (/\s/.test(current)) {
      index += 1;
      continue;
    }

    if ('+-*/()'.includes(current)) {
      tokens.push(current);
      index += 1;
      continue;
    }

    if (isDigit(current) || current === '.') {
      let number = current;
      index += 1;

      while (index < expression.length) {
        const next = expression[index];

        if (isDigit(next) || next === '.') {
          number += next;
          index += 1;
          continue;
        }

        break;
      }

      if ((number.match(/\./g) ?? []).length > 1) {
        throw new Error('Numbers can contain only one decimal point.');
      }

      tokens.push(number);
      continue;
    }

    throw new Error(`Unsupported character "${current}" in the expression.`);
  }

  return tokens;
}

function parseExpression(tokens: string[], state: { index: number }): number {
  let value = parseTerm(tokens, state);

  while (state.index < tokens.length) {
    const operator = tokens[state.index];

    if (operator !== '+' && operator !== '-') {
      break;
    }

    state.index += 1;
    const right = parseTerm(tokens, state);
    value = operator === '+' ? value + right : value - right;
  }

  return value;
}

function parseTerm(tokens: string[], state: { index: number }): number {
  let value = parseFactor(tokens, state);

  while (state.index < tokens.length) {
    const operator = tokens[state.index];

    if (operator !== '*' && operator !== '/') {
      break;
    }

    state.index += 1;
    const right = parseFactor(tokens, state);
    value = operator === '*' ? value * right : value / right;
  }

  return value;
}

function parseFactor(tokens: string[], state: { index: number }): number {
  const token = tokens[state.index];

  if (token === '+') {
    state.index += 1;
    return parseFactor(tokens, state);
  }

  if (token === '-') {
    state.index += 1;
    return -parseFactor(tokens, state);
  }

  if (token === '(') {
    state.index += 1;
    const value = parseExpression(tokens, state);

    if (tokens[state.index] !== ')') {
      throw new Error('Missing closing parenthesis.');
    }

    state.index += 1;
    return value;
  }

  if (!token || Number.isNaN(Number(token))) {
    throw new Error('Expected a number or opening parenthesis.');
  }

  state.index += 1;
  return Number(token);
}

export function calculate(expression: string) {
  const normalized = expression.trim();

  if (!normalized) {
    throw new Error('Please provide a math expression.');
  }

  const tokens = tokenize(normalized);
  const state = { index: 0 };
  const value = parseExpression(tokens, state);

  if (state.index !== tokens.length) {
    throw new Error('The expression contains extra unsupported input.');
  }

  if (!Number.isFinite(value)) {
    throw new Error('The expression did not produce a valid number.');
  }

  return `${normalized} = ${formatNumber(value)}`;
}