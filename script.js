function solve() {
    const method = document.getElementById("method").value;
    let info = "";
    let result = "";

    if (method === "falsePosition") {

        info =
`📘 روش نابجایی (False Position)
تابع: f(x) = 2 sin(x) + x − 2
بازه: [0.6 , 0.8]
ε = 10⁻⁴`;

        let a = 0.6, b = 0.8;
        const eps = 1e-4;

        function f(x) {
            return 2 * Math.sin(x) + x - 2;
        }

        let x;
        while (true) {
            x = (a * f(b) - b * f(a)) / (f(b) - f(a));
            if (Math.abs(f(x)) < eps) break;
            if (f(a) * f(x) < 0) b = x;
            else a = x;
        }

        result =
`✅ نتیجه حل
x ≈ ${x.toFixed(5)}
f(x) = ${f(x)}`;
    }

    else if (method === "bisection") {

        info =
`📘 روش دوبخشی (Bisection)
تابع: f(x) = x² − (1 − x)⁵
بازه: [0 , 1]
ε = 10⁻²`;

        let a = 0, b = 1;
        const eps = 1e-2;

        function f(x) {
            return x*x - Math.pow(1-x, 5);
        }

        let x;
        while (true) {
            x = (a + b) / 2;
            if (Math.abs(f(x)) < eps) break;
            if (f(a) * f(x) < 0) b = x;
            else a = x;
        }

        result =
`✅ نتیجه حل
x ≈ ${x.toFixed(4)}
f(x) = ${f(x)}`;
    }

    else if (method === "fixedPoint") {

        info =
`📘 روش نقطه ثابت (Fixed Point)
تابع: f(x) = eˣ − 4x²
تابع تکرار: g(x) = √(eˣ / 4)
x₀ = 0.4
ε = 5×10⁻³`;

        let x = 0.4;
        const eps = 5e-3;

        function f(x) {
            return Math.exp(x) - 4*x*x;
        }

        function g(x) {
            return Math.sqrt(Math.exp(x)/4);
        }

        while (true) {
            if (Math.abs(f(x)) < eps) break;
            x = g(x);
        }

        result =
`✅ نتیجه حل
x ≈ ${x.toFixed(5)}
f(x) = ${f(x)}`;
    }

    else if (method === "newton") {

        info =
`📘 روش نیوتن–رافسون (Newton-Raphson)
تابع: f(x) = x sin(x) − 1
مشتق: f′(x) = sin(x) + x cos(x)
x₀ = 1
ε = 10⁻⁵`;

        let x = 1;
        const eps = 1e-5;

        function f(x) {
            return x * Math.sin(x) - 1;
        }

        function df(x) {
            return Math.sin(x) + x * Math.cos(x);
        }

        while (true) {
            if (Math.abs(f(x)) < eps) break;
            x = x - f(x) / df(x);
        }

        result =
`✅ نتیجه حل
x ≈ ${x.toFixed(6)}
f(x) = ${f(x)}`;
    }

    document.getElementById("problemInfo").innerText = info;
    document.getElementById("output").innerText = result;
}
