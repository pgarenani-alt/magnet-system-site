import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Digital SAT Math | Comprehensive Review',
  description: 'A complete review of all Digital SAT Math topics: Algebra, Advanced Math, Problem-Solving & Data Analysis, and Geometry & Trigonometry.',
};

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const units: Unit[] = [
  {
    id: 'algebra',
    title: 'Unit 1 | Algebra',
    sections: [
      {
        title: 'Linear Equations — 1 Variable',
        items: [
          { label: 'Standard form', detail: 'ax + b = c  →  x = (c − b) / a' },
          { label: 'No solution', detail: 'Same coefficient, different constant  e.g. 5x + 2 = 5x + 9' },
          { label: 'Infinite solutions', detail: 'Equation reduces to 0 = 0  (identity)' },
          { label: 'Distributive', detail: 'a(b + c) = ab + ac — expand before isolating' },
        ],
      },
      {
        title: 'Linear Equations — 2 Variables',
        items: [
          { label: 'Literal equations', detail: 'Isolate the target variable using inverse operations' },
          { label: 'Substitution', detail: 'Solve one equation for a variable, substitute into the other' },
          { label: 'Elimination', detail: 'Add / subtract equations to cancel one variable' },
          { label: 'System — no solution', detail: 'Parallel lines: same slope, different y-intercept' },
          { label: 'System — infinite solutions', detail: 'Same line: one equation is a multiple of the other' },
        ],
      },
      {
        title: 'Linear Functions',
        items: [
          { label: 'Slope-intercept', detail: 'y = mx + b  |  m = slope, b = y-intercept' },
          { label: 'Slope', detail: 'm = (y₂ − y₁) / (x₂ − x₁)' },
          { label: 'Point-slope', detail: 'y − y₁ = m(x − x₁)' },
          { label: 'Rate of change', detail: 'f(x) = mx + b: m is rate of change, b is initial value' },
          { label: 'Parallel lines', detail: 'Same slope (m), different y-intercept' },
          { label: 'Perpendicular lines', detail: 'Slopes are negative reciprocals: m₁ · m₂ = −1' },
          { label: 'x-intercept', detail: 'Set y = 0 and solve for x' },
        ],
      },
      {
        title: 'Linear Inequalities',
        items: [
          { label: 'Flip the sign', detail: 'Multiply / divide both sides by a negative → reverse inequality' },
          { label: 'Compound AND', detail: 'a < x < b: solution is the intersection' },
          { label: 'Compound OR', detail: 'x < a or x > b: solution is the union' },
          { label: 'Graphing', detail: 'Dashed line for strict (<, >); solid for ≤, ≥; shade solution region' },
        ],
      },
    ],
  },
  {
    id: 'advanced-math',
    title: 'Unit 2 | Advanced Math',
    sections: [
      {
        title: 'Quadratic Functions',
        items: [
          { label: 'Standard form', detail: 'y = ax² + bx + c  |  vertex x = −b / (2a)' },
          { label: 'Vertex form', detail: 'y = a(x − h)² + k  |  vertex = (h, k)' },
          { label: 'Factored form', detail: 'y = a(x − r₁)(x − r₂)  |  roots are r₁, r₂' },
          { label: 'Quadratic formula', detail: 'x = [−b ± √(b² − 4ac)] / 2a' },
          { label: 'Discriminant', detail: 'b² − 4ac > 0: 2 real roots; = 0: 1 root; < 0: no real roots' },
          { label: 'Sum of roots', detail: 'r₁ + r₂ = −b/a' },
          { label: 'Product of roots', detail: 'r₁ · r₂ = c/a' },
          { label: 'Completing the square', detail: 'Add (b/2a)² to both sides to convert standard → vertex form' },
        ],
      },
      {
        title: 'Polynomial Operations',
        items: [
          { label: 'FOIL', detail: '(a + b)(c + d) = ac + ad + bc + bd' },
          { label: 'Difference of squares', detail: 'a² − b² = (a + b)(a − b)' },
          { label: 'Perfect square trinomial', detail: '(a ± b)² = a² ± 2ab + b²' },
          { label: 'Sum/diff of cubes', detail: 'a³ ± b³ = (a ± b)(a² ∓ ab + b²)' },
          { label: 'Remainder theorem', detail: 'f(a) = remainder when f(x) ÷ (x − a)' },
          { label: 'Factor theorem', detail: '(x − a) is a factor of f(x) iff f(a) = 0' },
        ],
      },
      {
        title: 'Rational Expressions',
        items: [
          { label: 'Simplifying', detail: 'Factor numerator & denominator; cancel common factors' },
          { label: 'Multiply / divide', detail: 'Multiply across; dividing = multiply by reciprocal' },
          { label: 'Add / subtract', detail: 'Find LCD, convert fractions, combine numerators' },
          { label: 'Extraneous solutions', detail: 'Check solutions do not make any denominator = 0' },
        ],
      },
      {
        title: 'Radical & Exponential Expressions',
        items: [
          { label: 'Radical ↔ exponent', detail: 'ⁿ√(x^m) = x^(m/n)' },
          { label: 'Product rule', detail: 'x^a · x^b = x^(a+b)' },
          { label: 'Quotient rule', detail: 'x^a / x^b = x^(a−b)' },
          { label: 'Power rule', detail: '(x^a)^b = x^(ab)' },
          { label: 'Negative exponent', detail: 'x^(−n) = 1/x^n' },
          { label: 'Zero exponent', detail: 'x^0 = 1  (x ≠ 0)' },
          { label: 'Rationalizing', detail: 'Multiply by conjugate to remove radical from denominator' },
        ],
      },
      {
        title: 'Exponential Functions',
        items: [
          { label: 'General form', detail: 'f(x) = a · bˣ  |  a = initial value, b = growth/decay factor' },
          { label: 'Growth', detail: 'b > 1  →  increasing function' },
          { label: 'Decay', detail: '0 < b < 1  →  decreasing function' },
          { label: 'Percent growth', detail: 'b = 1 + r  (r = rate as decimal)' },
          { label: 'Percent decay', detail: 'b = 1 − r' },
          { label: 'Compound interest', detail: 'A = P(1 + r/n)^(nt)  |  n = compoundings/year' },
          { label: 'Continuous growth', detail: 'A = Pe^(rt)  |  e ≈ 2.718' },
        ],
      },
      {
        title: 'Functions — Notation & Transformations',
        items: [
          { label: 'f(x + c)', detail: 'Shift LEFT c units' },
          { label: 'f(x − c)', detail: 'Shift RIGHT c units' },
          { label: 'f(x) + c', detail: 'Shift UP c units' },
          { label: 'f(x) − c', detail: 'Shift DOWN c units' },
          { label: '−f(x)', detail: 'Reflect over x-axis' },
          { label: 'f(−x)', detail: 'Reflect over y-axis' },
          { label: 'c · f(x)', detail: 'Vertical stretch (c > 1) or compression (0 < c < 1)' },
          { label: 'Composition', detail: '(f ∘ g)(x) = f(g(x))  — apply g first, then f' },
          { label: 'Inverse', detail: 'Swap x and y, then solve for y; domain/range swap' },
        ],
      },
    ],
  },
  {
    id: 'data-analysis',
    title: 'Unit 3 | Problem-Solving & Data Analysis',
    sections: [
      {
        title: 'Ratios, Rates & Proportions',
        items: [
          { label: 'Ratio', detail: 'a : b = a/b  — part to part or part to whole' },
          { label: 'Proportion', detail: 'a/b = c/d  →  cross-multiply: ad = bc' },
          { label: 'Unit rate', detail: 'Divide quantity by 1 unit of comparison' },
          { label: 'Scale factor', detail: 'Multiply every dimension by the same constant k' },
          { label: 'Direct variation', detail: 'y = kx  — y doubles when x doubles' },
          { label: 'Inverse variation', detail: 'y = k/x  — y halves when x doubles' },
        ],
      },
      {
        title: 'Percentages',
        items: [
          { label: 'Percent of', detail: 'Part = Percent × Whole  →  Part/Whole × 100' },
          { label: 'Percent change', detail: '(New − Old) / Old × 100%' },
          { label: 'Percent increase', detail: 'New = Old × (1 + r)' },
          { label: 'Percent decrease', detail: 'New = Old × (1 − r)' },
          { label: 'Successive changes', detail: 'Multiply each factor: 10% up then 10% down ≠ 0%' },
        ],
      },
      {
        title: 'Unit Conversions',
        items: [
          { label: 'Dimensional analysis', detail: 'Multiply by conversion fractions until units cancel' },
          { label: 'Key conversions', detail: '1 mi = 5280 ft; 1 ft = 12 in; 1 kg = 2.2 lb; 1 gal = 3.785 L' },
        ],
      },
      {
        title: 'Statistics — Center & Spread',
        items: [
          { label: 'Mean', detail: 'Sum of all values ÷ number of values' },
          { label: 'Median', detail: 'Middle value when sorted; avg of middle two if even n' },
          { label: 'Mode', detail: 'Most frequently occurring value' },
          { label: 'Range', detail: 'Max − Min' },
          { label: 'Standard deviation', detail: 'Measures spread around the mean; higher = more spread' },
          { label: 'Outlier effect', detail: 'Outliers pull mean more than median; median is resistant' },
          { label: 'Weighted mean', detail: 'Σ(value × weight) / Σ(weights)' },
        ],
      },
      {
        title: 'Data Distributions',
        items: [
          { label: 'Symmetric / normal', detail: 'Mean = Median = Mode; bell-shaped' },
          { label: 'Right-skewed', detail: 'Long tail to the right; Mean > Median' },
          { label: 'Left-skewed', detail: 'Long tail to the left; Mean < Median' },
          { label: 'Margin of error', detail: 'Accounts for sampling variability; interval = estimate ± MoE' },
          { label: 'Sampling bias', detail: 'Non-random selection → results can\'t generalize to population' },
          { label: 'Correlation ≠ causation', detail: 'Association does not imply one variable causes the other' },
        ],
      },
      {
        title: 'Probability',
        items: [
          { label: 'Basic probability', detail: 'P(A) = favorable outcomes / total outcomes' },
          { label: 'Complement', detail: 'P(not A) = 1 − P(A)' },
          { label: 'AND (independent)', detail: 'P(A and B) = P(A) × P(B)' },
          { label: 'OR', detail: 'P(A or B) = P(A) + P(B) − P(A and B)' },
          { label: 'Conditional', detail: 'P(A | B) = P(A and B) / P(B)' },
          { label: 'Two-way tables', detail: 'Read joint/marginal frequencies; use to find conditional P' },
        ],
      },
      {
        title: 'Linear vs. Exponential Growth',
        items: [
          { label: 'Linear', detail: 'Constant rate of change (additive); y = mx + b' },
          { label: 'Exponential', detail: 'Constant percent change (multiplicative); y = a · bˣ' },
          { label: 'Quadratic', detail: 'Constant second difference; y = ax² + bx + c' },
          { label: 'Identifying from table', detail: 'Equal Δy → linear; equal ratio y₂/y₁ → exponential' },
        ],
      },
    ],
  },
  {
    id: 'geometry',
    title: 'Unit 4 | Geometry & Trigonometry',
    sections: [
      {
        title: 'Lines & Angles',
        items: [
          { label: 'Supplementary', detail: 'Two angles summing to 180°' },
          { label: 'Complementary', detail: 'Two angles summing to 90°' },
          { label: 'Vertical angles', detail: 'Equal angles formed by two intersecting lines' },
          { label: 'Transversal / parallel', detail: 'Alternate interior ∠s equal; co-interior ∠s supplementary' },
          { label: 'Triangle sum', detail: 'Interior angles of any triangle = 180°' },
          { label: 'Exterior angle', detail: 'Exterior ∠ = sum of the two non-adjacent interior angles' },
        ],
      },
      {
        title: 'Area & Perimeter',
        items: [
          { label: 'Rectangle', detail: 'A = lw  |  P = 2(l + w)' },
          { label: 'Triangle', detail: 'A = ½bh' },
          { label: 'Trapezoid', detail: 'A = ½(b₁ + b₂)h' },
          { label: 'Circle', detail: 'A = πr²  |  C = 2πr = πd' },
          { label: 'Sector area', detail: 'A = (θ/360°)πr²  — θ in degrees' },
          { label: 'Arc length', detail: 'L = (θ/360°) · 2πr' },
        ],
      },
      {
        title: 'Volume & Surface Area',
        items: [
          { label: 'Rectangular prism', detail: 'V = lwh  |  SA = 2(lw + lh + wh)' },
          { label: 'Cylinder', detail: 'V = πr²h  |  SA = 2πr² + 2πrh' },
          { label: 'Sphere', detail: 'V = (4/3)πr³  |  SA = 4πr²' },
          { label: 'Cone', detail: 'V = (1/3)πr²h' },
          { label: 'Pyramid', detail: 'V = (1/3)Bh  — B = area of base' },
        ],
      },
      {
        title: 'Triangles',
        items: [
          { label: 'Pythagorean theorem', detail: 'a² + b² = c²  (c = hypotenuse)' },
          { label: '45-45-90', detail: 'Legs = x; hypotenuse = x√2' },
          { label: '30-60-90', detail: 'Short leg = x; long leg = x√3; hypotenuse = 2x' },
          { label: 'Pythagorean triples', detail: '3-4-5, 5-12-13, 8-15-17 (and multiples)' },
          { label: 'Similar triangles', detail: 'Corresponding sides proportional; corresponding angles equal' },
          { label: 'Triangle inequality', detail: 'Sum of any two sides > third side' },
          { label: 'Midpoint', detail: 'M = ((x₁+x₂)/2, (y₁+y₂)/2)' },
          { label: 'Distance', detail: 'd = √[(x₂−x₁)² + (y₂−y₁)²]' },
        ],
      },
      {
        title: 'Circles',
        items: [
          { label: 'Standard form', detail: '(x − h)² + (y − k)² = r²  — center (h,k), radius r' },
          { label: 'Inscribed angle', detail: 'Half the central angle that subtends the same arc' },
          { label: 'Tangent', detail: 'Perpendicular to radius at point of tangency' },
          { label: 'Chord', detail: 'Perpendicular bisector of a chord passes through center' },
          { label: 'Radian measure', detail: 'θ (rad) = arc length / radius  |  π rad = 180°' },
        ],
      },
      {
        title: 'Trigonometry',
        items: [
          { label: 'SOH-CAH-TOA', detail: 'sin θ = opp/hyp  |  cos θ = adj/hyp  |  tan θ = opp/adj' },
          { label: 'Cofunction identity', detail: 'sin θ = cos(90° − θ)  — complementary angles' },
          { label: 'Pythagorean identity', detail: 'sin²θ + cos²θ = 1' },
          { label: 'Common values', detail: 'sin 30°=½, sin 45°=√2/2, sin 60°=√3/2' },
          { label: 'tan θ', detail: 'tan θ = sin θ / cos θ  |  tan 45° = 1' },
          { label: 'Unit circle', detail: 'Point on unit circle: (cos θ, sin θ)' },
        ],
      },
      {
        title: 'Coordinate Geometry',
        items: [
          { label: 'Slope from equation', detail: 'Rewrite in y = mx + b to read m directly' },
          { label: 'Parallel lines', detail: 'Same slope m' },
          { label: 'Perpendicular lines', detail: 'Slopes multiply to −1' },
          { label: 'Completing the square', detail: 'Used to find center/radius of circle from general form' },
          { label: 'x-intercepts', detail: 'Set y = 0; these are the real zeros of the function' },
          { label: 'Reflections', detail: 'Over x-axis: (x,y)→(x,−y); over y-axis: (x,y)→(−x,y)' },
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface Item {
  label: string;
  detail: string;
}

interface Section {
  title: string;
  items: Item[];
}

interface Unit {
  id: string;
  title: string;
  sections: Section[];
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function UnitHeader({ title }: { title: string }) {
  return (
    <div className="unit-header">
      <h2>{title}</h2>
    </div>
  );
}

function SectionBlock({ section }: { section: Section }) {
  return (
    <div className="section-block">
      <h3>{section.title}</h3>
      <ul>
        {section.items.map((item) => (
          <li key={item.label}>
            <span className="item-label">{item.label}:</span>{' '}
            <span className="item-detail">{item.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function SatMathReviewPage() {
  return (
    <>
      <style>{`
        /* ---- Reset & base ---- */
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body { background: #0f1117; color: #e8eaf0; }

        .page-wrapper {
          font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          font-size: 10pt;
          line-height: 1.45;
          color: #222;
          background: #fff;
          max-width: 1100px;
          margin: 0 auto;
          padding: 0.5in;
        }

        /* ---- Page title ---- */
        .page-title {
          text-align: center;
          font-size: 18pt;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #1B2A4A;
          border-bottom: 3px solid #1B2A4A;
          padding-bottom: 10px;
          margin-bottom: 24px;
        }

        /* ---- Grid layout ---- */
        .grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0 36px;
        }

        /* ---- Unit block ---- */
        .unit {
          break-inside: avoid;
          margin-bottom: 20px;
        }

        /* make each unit span both columns when it's a "full-width" marker */
        .unit-full {
          grid-column: 1 / -1;
        }

        /* ---- Unit header ---- */
        .unit-header h2 {
          font-size: 11.5pt;
          font-weight: 700;
          color: #fff;
          background: #1B2A4A;
          padding: 6px 12px;
          border-radius: 4px;
          margin-bottom: 10px;
          letter-spacing: 0.5px;
        }

        /* ---- Section block ---- */
        .section-block {
          margin-bottom: 10px;
          break-inside: avoid;
        }

        .section-block h3 {
          font-size: 10pt;
          font-weight: 700;
          color: #8a6212;
          border-bottom: 1px solid #ddd;
          padding-bottom: 2px;
          margin-bottom: 5px;
        }

        .section-block ul {
          list-style: disc;
          padding-left: 18px;
        }

        .section-block li {
          margin-bottom: 3px;
          font-size: 9.5pt;
        }

        .item-label {
          font-weight: 700;
          color: #1B2A4A;
        }

        .item-detail {
          color: #333;
        }

        /* ---- Column break helpers ---- */
        .col-break { break-before: column; }

        /* ---- Print / PDF styles ---- */
        @media print {
          @page { size: letter; margin: 0.5in; }
          body { background: #fff; }
          .no-print { display: none !important; }
          .page-wrapper { max-width: 100%; padding: 0; }
        }

        /* ---- Screen-only wrapper (dark chrome) ---- */
        @media screen {
          .screen-chrome {
            background: #0f1117;
            min-height: 100vh;
            padding: 32px 16px;
          }
          .page-wrapper {
            box-shadow: 0 4px 40px rgba(0,0,0,0.5);
            border-radius: 6px;
          }
          .print-btn {
            display: flex;
            justify-content: flex-end;
            margin-bottom: 16px;
          }
          .print-btn button {
            background: #1B2A4A;
            color: #fff;
            border: none;
            padding: 8px 20px;
            border-radius: 4px;
            font-size: 10pt;
            cursor: pointer;
            font-weight: 600;
            letter-spacing: 0.5px;
          }
          .print-btn button:hover { background: #2a3f6a; }
        }
      `}</style>

      <div className="screen-chrome">
        {/* Print button — screen only */}
        <div className="print-btn no-print" style={{ maxWidth: 1100, margin: '0 auto 0' }}>
          <button onClick={() => typeof window !== 'undefined' && window.print()}>
            Print / Save PDF
          </button>
        </div>

        <div className="page-wrapper">
          <h1 className="page-title">Digital SAT Math — Comprehensive Review</h1>

          {/* ----------------------------------------------------------------
              Two-column grid
              Units 1–4 flow naturally; sections keep break-inside: avoid
          ---------------------------------------------------------------- */}
          <div className="grid" style={{ columnGap: 36 }}>

            {/* ---- UNIT 1: ALGEBRA ---- */}
            <div className="unit" style={{ gridColumn: '1 / -1' }}>
              <div className="unit-header"><h2>{units[0].title}</h2></div>
              <div style={{ columns: '2', columnGap: '36px' }}>
                {units[0].sections.map((s) => (
                  <SectionBlock key={s.title} section={s} />
                ))}
              </div>
            </div>

            {/* ---- UNIT 2: ADVANCED MATH ---- */}
            <div className="unit" style={{ gridColumn: '1 / -1' }}>
              <div className="unit-header"><h2>{units[1].title}</h2></div>
              <div style={{ columns: '2', columnGap: '36px' }}>
                {units[1].sections.map((s) => (
                  <SectionBlock key={s.title} section={s} />
                ))}
              </div>
            </div>

            {/* ---- UNIT 3: PROBLEM-SOLVING & DATA ANALYSIS ---- */}
            <div className="unit" style={{ gridColumn: '1 / -1' }}>
              <div className="unit-header"><h2>{units[2].title}</h2></div>
              <div style={{ columns: '2', columnGap: '36px' }}>
                {units[2].sections.map((s) => (
                  <SectionBlock key={s.title} section={s} />
                ))}
              </div>
            </div>

            {/* ---- UNIT 4: GEOMETRY & TRIG ---- */}
            <div className="unit" style={{ gridColumn: '1 / -1' }}>
              <div className="unit-header"><h2>{units[3].title}</h2></div>
              <div style={{ columns: '2', columnGap: '36px' }}>
                {units[3].sections.map((s) => (
                  <SectionBlock key={s.title} section={s} />
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
