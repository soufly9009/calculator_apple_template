 const display = document.getElementById('display');
        const expression = document.getElementById('expression');

        let current = '0';
        let previous = null;
        let operator = null;
        let justCalculated = false;
        let activeOp = null;

        function updateDisplay(val) {
            display.textContent = val;
            display.classList.toggle('small', val.length > 9);
        }

        function setActiveOperator(op) {
            document.querySelectorAll('.btn-orange').forEach(b => b.classList.remove('active'));
            if (op) {
                document.querySelectorAll('[data-value]').forEach(b => {
                    if (b.dataset.value === op) b.classList.add('active');
                });
            }
        }

        function calculate(a, op, b) {
            a = parseFloat(a);
            b = parseFloat(b);
            if (op === '+') return a + b;
            if (op === '−') return a - b;
            if (op === '×') return a * b;
            if (op === '÷') return b !== 0 ? a / b : 'Error';
        }

        function formatResult(val) {
            if (val === 'Error') return 'Error';
            let s = parseFloat(val.toFixed(10)).toString();
            return s;
        }

        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;
                const value = btn.dataset.value;

                if (action === 'digit') {
                    if (justCalculated) {
                        current = value;
                        justCalculated = false;
                        setActiveOperator(null);
                    } else {
                        current = current === '0' ? value : current + value;
                    }
                    updateDisplay(current);
                }

                else if (action === 'decimal') {
                    if (justCalculated) { current = '0'; justCalculated = false; }
                    if (!current.includes('.')) current += '.';
                    updateDisplay(current);
                }

                else if (action === 'operator') {
                    if (operator && !justCalculated) {
                        const result = calculate(previous, operator, current);
                        previous = formatResult(result);
                        updateDisplay(previous);
                    } else {
                        previous = current;
                    }
                    operator = value;
                    justCalculated = true;
                    expression.textContent = previous + ' ' + operator;
                    setActiveOperator(value);
                }

                else if (action === 'equals') {
                    if (operator && previous !== null) {
                        const result = calculate(previous, operator, current);
                        expression.textContent = previous + ' ' + operator + ' ' + current + ' =';
                        current = formatResult(result);
                        previous = null;
                        operator = null;
                        justCalculated = true;
                        setActiveOperator(null);
                        updateDisplay(current);
                    }
                }

                else if (action === 'clear') {
                    current = '0';
                    previous = null;
                    operator = null;
                    justCalculated = false;
                    expression.textContent = '';
                    setActiveOperator(null);
                    updateDisplay('0');
                    btn.textContent = 'AC';
                }

                else if (action === 'sign') {
                    current = (parseFloat(current) * -1).toString();
                    updateDisplay(current);
                }

                else if (action === 'percent') {
                    current = (parseFloat(current) / 100).toString();
                    updateDisplay(current);
                }

                if (action === 'digit' || action === 'decimal') {
                    const clearBtn = document.querySelector('[data-action="clear"]');
                    clearBtn.textContent = current === '0' && !operator ? 'AC' : 'C';
                }
            });
        });

        document.addEventListener('keydown', e => {
            const map = {
                '0':'0','1':'1','2':'2','3':'3','4':'4',
                '5':'5','6':'6','7':'7','8':'8','9':'9',
                '.':'.', ',':'.',
                '+':'+', '-':'−', '*':'×', '/':'÷',
                'Enter':'=', '=':'=',
                'Backspace':'back', 'Escape':'clear', '%':'%'
            };
            const k = map[e.key];
            if (!k) return;
            if ('0123456789'.includes(k)) {
                document.querySelector(`[data-value="${k}"]`)?.click();
            } else if (k === '.') {
                document.querySelector('[data-action="decimal"]')?.click();
            } else if (['+','−','×','÷'].includes(k)) {
                document.querySelector(`[data-value="${k}"]`)?.click();
            } else if (k === '=') {
                document.querySelector('[data-action="equals"]')?.click();
            } else if (k === 'clear') {
                document.querySelector('[data-action="clear"]')?.click();
            } else if (k === '%') {
                document.querySelector('[data-action="percent"]')?.click();
            } else if (k === 'back') {
                if (!justCalculated && current.length > 1) {
                    current = current.slice(0, -1) || '0';
                } else {
                    current = '0';
                }
                updateDisplay(current);
            }
        });