/**
 * LSM Mastery Curriculum
 * Complete knowledge graph for Linear Statistical Models
 * Each module contains: concept, visualization, and drill content
 */

export const curriculum = [
  {
    id: 'matrix-algebra',
    title: 'Matrix Algebra Review',
    order: 1,
    prerequisites: [],
    icon: 'Grid3X3',
    estimatedMinutes: 45,
    concept: {
      title: 'Essential Matrix Operations for Linear Models',
      sections: [
        {
          heading: 'Projection Matrices',
          content: `A projection matrix $\\mathbf{P}$ projects vectors onto a subspace. For a matrix $\\mathbf{X}$ with full column rank, the projection matrix onto the column space of $\\mathbf{X}$ is:`,
          latex: '\\mathbf{P} = \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top',
          explanation: `This matrix takes any vector $\\mathbf{y}$ and finds the closest point in the column space of $\\mathbf{X}$. The result $\\mathbf{Py}$ is the orthogonal projection of $\\mathbf{y}$ onto $\\mathcal{C}(\\mathbf{X})$.`
        },
        {
          heading: 'Idempotent Matrices',
          content: `A matrix $\\mathbf{A}$ is idempotent if $\\mathbf{A}^2 = \\mathbf{A}$. Projection matrices are always idempotent:`,
          latex: '\\mathbf{P}^2 = \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top = \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top = \\mathbf{P}',
          explanation: `Idempotency means applying the projection twice gives the same result as applying it once. Once a vector is in the subspace, projecting again doesn't move it.`
        },
        {
          heading: 'Rank and Trace',
          content: `For an idempotent matrix $\\mathbf{P}$, the trace equals the rank:`,
          latex: '\\text{tr}(\\mathbf{P}) = \\text{rank}(\\mathbf{P}) = \\text{dim}(\\mathcal{C}(\\mathbf{X}))',
          explanation: `The eigenvalues of an idempotent matrix are only 0 or 1. The trace (sum of eigenvalues) counts the 1s, which equals the dimension of the projection subspace.`
        },
        {
          heading: 'Complementary Projections',
          content: `If $\\mathbf{P}$ projects onto $\\mathcal{C}(\\mathbf{X})$, then $\\mathbf{M} = \\mathbf{I} - \\mathbf{P}$ projects onto the orthogonal complement:`,
          latex: '\\mathbf{M} = \\mathbf{I} - \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top',
          explanation: `This "residual maker" matrix $\\mathbf{M}$ is crucial in regression. It projects $\\mathbf{y}$ onto the space orthogonal to $\\mathcal{C}(\\mathbf{X})$, giving us the residuals.`
        }
      ]
    },
    visualization: {
      type: 'projection-3d',
      description: 'Interactive 3D visualization showing a vector being projected onto a 2D plane. The user can rotate the view and see how the projection and residual are orthogonal.',
      parameters: ['vector_y', 'plane_basis']
    },
    drills: [
      {
        id: 'ma-1',
        type: 'derivation',
        question: 'Prove that the projection matrix $\\mathbf{P} = \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top$ is symmetric.',
        answer: `Taking the transpose: $\\mathbf{P}^\\top = (\\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top)^\\top = \\mathbf{X}((\\mathbf{X}^\\top\\mathbf{X})^{-1})^\\top\\mathbf{X}^\\top = \\mathbf{X}((\\mathbf{X}^\\top\\mathbf{X})^\\top)^{-1}\\mathbf{X}^\\top = \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top = \\mathbf{P}$. The key step uses the fact that $(\\mathbf{X}^\\top\\mathbf{X})$ is symmetric.`,
        difficulty: 2
      },
      {
        id: 'ma-2',
        type: 'calculation',
        question: 'If $\\mathbf{P}$ is a $5 \\times 5$ projection matrix with $\\text{rank}(\\mathbf{P}) = 3$, what is $\\text{tr}(\\mathbf{I} - \\mathbf{P})$?',
        answer: '$\\text{tr}(\\mathbf{I} - \\mathbf{P}) = \\text{tr}(\\mathbf{I}) - \\text{tr}(\\mathbf{P}) = 5 - 3 = 2$. The complementary projection has rank equal to $n - \\text{rank}(\\mathbf{P})$.',
        difficulty: 1
      },
      {
        id: 'ma-3',
        type: 'conceptual',
        question: 'Why must $\\mathbf{X}^\\top\\mathbf{X}$ be invertible for the projection formula to work? What assumption does this require?',
        answer: '$\\mathbf{X}^\\top\\mathbf{X}$ is invertible if and only if $\\mathbf{X}$ has full column rank. This requires that the columns of $\\mathbf{X}$ are linearly independent, meaning no predictor is a perfect linear combination of others (no perfect multicollinearity).',
        difficulty: 2
      },
      {
        id: 'ma-4',
        type: 'derivation',
        question: 'Show that $\\mathbf{P}\\mathbf{M} = \\mathbf{0}$ where $\\mathbf{M} = \\mathbf{I} - \\mathbf{P}$.',
        answer: '$\\mathbf{P}\\mathbf{M} = \\mathbf{P}(\\mathbf{I} - \\mathbf{P}) = \\mathbf{P} - \\mathbf{P}^2 = \\mathbf{P} - \\mathbf{P} = \\mathbf{0}$ (using idempotency). This shows that the projection onto $\\mathcal{C}(\\mathbf{X})$ and the projection onto its orthogonal complement are truly orthogonal.',
        difficulty: 2
      }
    ]
  },
  {
    id: 'general-linear-model',
    title: 'The General Linear Model',
    order: 2,
    prerequisites: ['matrix-algebra'],
    icon: 'FunctionSquare',
    estimatedMinutes: 60,
    concept: {
      title: 'Model Specification and Gauss-Markov Assumptions',
      sections: [
        {
          heading: 'The Model',
          content: 'The general linear model relates an $n \\times 1$ response vector $\\mathbf{y}$ to a $n \\times p$ design matrix $\\mathbf{X}$ through:',
          latex: '\\mathbf{y} = \\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}',
          explanation: 'Here $\\boldsymbol{\\beta}$ is a $p \\times 1$ vector of unknown parameters, and $\\boldsymbol{\\varepsilon}$ is an $n \\times 1$ vector of random errors.'
        },
        {
          heading: 'Gauss-Markov Assumptions',
          content: 'The classical assumptions on the error term $\\boldsymbol{\\varepsilon}$ are:',
          latex: '\\mathbb{E}[\\boldsymbol{\\varepsilon}] = \\mathbf{0}, \\quad \\text{Var}(\\boldsymbol{\\varepsilon}) = \\sigma^2\\mathbf{I}_n',
          explanation: 'This means: (1) Errors have zero mean, (2) Errors have constant variance $\\sigma^2$ (homoscedasticity), and (3) Errors are uncorrelated with each other.'
        },
        {
          heading: 'Implications for Response',
          content: 'Under these assumptions, the response vector has:',
          latex: '\\mathbb{E}[\\mathbf{y}] = \\mathbf{X}\\boldsymbol{\\beta}, \\quad \\text{Var}(\\mathbf{y}) = \\sigma^2\\mathbf{I}_n',
          explanation: 'The expected value of $\\mathbf{y}$ lies in the column space of $\\mathbf{X}$. Each observation has the same variance $\\sigma^2$ and observations are uncorrelated.'
        },
        {
          heading: 'Full Rank Assumption',
          content: 'We typically assume $\\mathbf{X}$ has full column rank:',
          latex: '\\text{rank}(\\mathbf{X}) = p \\leq n',
          explanation: 'This ensures $\\mathbf{X}^\\top\\mathbf{X}$ is invertible and $\\boldsymbol{\\beta}$ is uniquely estimable. When this fails (multicollinearity), we need generalized inverses or regularization.'
        }
      ]
    },
    visualization: {
      type: 'regression-plane',
      description: 'A 3D scatter plot showing data points and a fitted regression plane. Users can toggle the display of residuals (vertical lines from points to plane).',
      parameters: ['show_residuals', 'rotate_view']
    },
    drills: [
      {
        id: 'glm-1',
        type: 'conceptual',
        question: 'Why does the assumption $\\text{Var}(\\boldsymbol{\\varepsilon}) = \\sigma^2\\mathbf{I}_n$ imply both homoscedasticity AND uncorrelated errors?',
        answer: 'The variance-covariance matrix $\\sigma^2\\mathbf{I}_n$ has $\\sigma^2$ on the diagonal (equal variance for all observations = homoscedasticity) and 0 on all off-diagonal elements (zero covariance between any two different observations = uncorrelated errors).',
        difficulty: 2
      },
      {
        id: 'glm-2',
        type: 'conceptual',
        question: 'In the model $\\mathbf{y} = \\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$, which quantities are random and which are fixed (non-random)?',
        answer: 'Fixed: $\\mathbf{X}$ (design matrix), $\\boldsymbol{\\beta}$ (true parameter vector). Random: $\\boldsymbol{\\varepsilon}$ (error vector), $\\mathbf{y}$ (response vector, because it contains $\\boldsymbol{\\varepsilon}$). Note: In some contexts (random-X regression), $\\mathbf{X}$ may also be random.',
        difficulty: 1
      },
      {
        id: 'glm-3',
        type: 'derivation',
        question: 'Derive the variance of a single observation $y_i$ under the Gauss-Markov assumptions.',
        answer: '$\\text{Var}(y_i) = \\text{Var}(\\mathbf{x}_i^\\top\\boldsymbol{\\beta} + \\varepsilon_i) = \\text{Var}(\\varepsilon_i) = \\sigma^2$. The term $\\mathbf{x}_i^\\top\\boldsymbol{\\beta}$ is a constant (non-random), so it contributes zero variance.',
        difficulty: 1
      },
      {
        id: 'glm-4',
        type: 'application',
        question: 'For simple linear regression $y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$, write the design matrix $\\mathbf{X}$ for $n=3$ observations.',
        answer: '$\\mathbf{X} = \\begin{pmatrix} 1 & x_1 \\\\ 1 & x_2 \\\\ 1 & x_3 \\end{pmatrix}$. The first column of 1s corresponds to the intercept $\\beta_0$, and the second column contains the predictor values corresponding to the slope $\\beta_1$.',
        difficulty: 1
      }
    ]
  },
  {
    id: 'least-squares',
    title: 'Least Squares Estimation',
    order: 3,
    prerequisites: ['matrix-algebra', 'general-linear-model'],
    icon: 'Target',
    estimatedMinutes: 75,
    concept: {
      title: 'Derivation and Geometric Interpretation of OLS',
      sections: [
        {
          heading: 'The Least Squares Criterion',
          content: 'We seek $\\hat{\\boldsymbol{\\beta}}$ that minimizes the sum of squared residuals:',
          latex: 'S(\\boldsymbol{\\beta}) = (\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta})^\\top(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}) = \\|\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}\\|^2',
          explanation: 'This is equivalent to finding the point in $\\mathcal{C}(\\mathbf{X})$ closest to $\\mathbf{y}$ in Euclidean distance.'
        },
        {
          heading: 'Calculus Derivation',
          content: 'Taking the derivative with respect to $\\boldsymbol{\\beta}$ and setting equal to zero:',
          latex: '\\frac{\\partial S}{\\partial \\boldsymbol{\\beta}} = -2\\mathbf{X}^\\top(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}) = \\mathbf{0}',
          explanation: 'This uses the matrix calculus result that $\\frac{\\partial}{\\partial \\mathbf{b}}(\\mathbf{a} - \\mathbf{Bb})^\\top(\\mathbf{a} - \\mathbf{Bb}) = -2\\mathbf{B}^\\top(\\mathbf{a} - \\mathbf{Bb})$.'
        },
        {
          heading: 'Normal Equations',
          content: 'Rearranging gives the normal equations:',
          latex: '\\mathbf{X}^\\top\\mathbf{X}\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^\\top\\mathbf{y}',
          explanation: 'These are called "normal" equations because the residual vector $\\mathbf{y} - \\mathbf{X}\\hat{\\boldsymbol{\\beta}}$ is normal (perpendicular) to the column space of $\\mathbf{X}$.'
        },
        {
          heading: 'The OLS Estimator',
          content: 'Solving the normal equations (assuming $\\mathbf{X}$ has full rank):',
          latex: '\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{y}',
          explanation: 'This is the Ordinary Least Squares (OLS) estimator. It is a linear function of $\\mathbf{y}$, which will be crucial for deriving its properties.'
        },
        {
          heading: 'Geometric Interpretation',
          content: 'The fitted values are the projection of $\\mathbf{y}$ onto $\\mathcal{C}(\\mathbf{X})$:',
          latex: '\\hat{\\mathbf{y}} = \\mathbf{X}\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{y} = \\mathbf{P}\\mathbf{y}',
          explanation: 'The hat matrix $\\mathbf{P}$ (also denoted $\\mathbf{H}$) "puts a hat on $\\mathbf{y}$" by projecting it onto the model space. The residuals are $\\hat{\\boldsymbol{\\varepsilon}} = \\mathbf{y} - \\hat{\\mathbf{y}} = (\\mathbf{I} - \\mathbf{P})\\mathbf{y} = \\mathbf{M}\\mathbf{y}$.'
        },
        {
          heading: 'Orthogonality of Residuals',
          content: 'A fundamental result is that residuals are orthogonal to fitted values:',
          latex: '\\hat{\\mathbf{y}}^\\top\\hat{\\boldsymbol{\\varepsilon}} = (\\mathbf{P}\\mathbf{y})^\\top(\\mathbf{M}\\mathbf{y}) = \\mathbf{y}^\\top\\mathbf{P}^\\top\\mathbf{M}\\mathbf{y} = \\mathbf{y}^\\top\\mathbf{P}\\mathbf{M}\\mathbf{y} = 0',
          explanation: 'This follows from $\\mathbf{PM} = \\mathbf{0}$. Geometrically, the residual vector is perpendicular to the model subspace.'
        }
      ]
    },
    visualization: {
      type: 'regression-interactive',
      description: 'Interactive 2D regression plot where users can add/remove/drag points. Shows the regression line updating in real-time, with residuals displayed as vertical lines. Includes displays of the current beta-hat values and R-squared.',
      parameters: ['data_points', 'show_residuals', 'show_equation']
    },
    drills: [
      {
        id: 'ls-1',
        type: 'derivation',
        question: 'Starting from $S(\\boldsymbol{\\beta}) = (\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta})^\\top(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta})$, expand this expression and show it equals $\\mathbf{y}^\\top\\mathbf{y} - 2\\boldsymbol{\\beta}^\\top\\mathbf{X}^\\top\\mathbf{y} + \\boldsymbol{\\beta}^\\top\\mathbf{X}^\\top\\mathbf{X}\\boldsymbol{\\beta}$.',
        answer: 'Let $\\mathbf{r} = \\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}$. Then $S = \\mathbf{r}^\\top\\mathbf{r} = (\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta})^\\top(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}) = \\mathbf{y}^\\top\\mathbf{y} - \\mathbf{y}^\\top\\mathbf{X}\\boldsymbol{\\beta} - \\boldsymbol{\\beta}^\\top\\mathbf{X}^\\top\\mathbf{y} + \\boldsymbol{\\beta}^\\top\\mathbf{X}^\\top\\mathbf{X}\\boldsymbol{\\beta}$. Since $\\mathbf{y}^\\top\\mathbf{X}\\boldsymbol{\\beta}$ is a scalar, it equals its transpose: $\\boldsymbol{\\beta}^\\top\\mathbf{X}^\\top\\mathbf{y}$. Thus $S = \\mathbf{y}^\\top\\mathbf{y} - 2\\boldsymbol{\\beta}^\\top\\mathbf{X}^\\top\\mathbf{y} + \\boldsymbol{\\beta}^\\top\\mathbf{X}^\\top\\mathbf{X}\\boldsymbol{\\beta}$.',
        difficulty: 2
      },
      {
        id: 'ls-2',
        type: 'derivation',
        question: 'Verify that the Hessian of $S(\\boldsymbol{\\beta})$ is $2\\mathbf{X}^\\top\\mathbf{X}$, and explain why this confirms $\\hat{\\boldsymbol{\\beta}}$ is a minimum.',
        answer: 'The gradient is $\\nabla S = -2\\mathbf{X}^\\top\\mathbf{y} + 2\\mathbf{X}^\\top\\mathbf{X}\\boldsymbol{\\beta}$. The Hessian is $\\mathbf{H} = \\frac{\\partial^2 S}{\\partial\\boldsymbol{\\beta}\\partial\\boldsymbol{\\beta}^\\top} = 2\\mathbf{X}^\\top\\mathbf{X}$. Since $\\mathbf{X}$ has full column rank, $\\mathbf{X}^\\top\\mathbf{X}$ is positive definite, so the Hessian is positive definite. This means the critical point is a global minimum.',
        difficulty: 3
      },
      {
        id: 'ls-3',
        type: 'conceptual',
        question: 'Explain geometrically why $\\mathbf{X}^\\top\\hat{\\boldsymbol{\\varepsilon}} = \\mathbf{0}$ (each column of $\\mathbf{X}$ is orthogonal to the residual vector).',
        answer: 'The residual vector $\\hat{\\boldsymbol{\\varepsilon}} = \\mathbf{y} - \\hat{\\mathbf{y}}$ points from the fitted values (in the column space of $\\mathbf{X}$) to the observed $\\mathbf{y}$. Since $\\hat{\\mathbf{y}}$ is the orthogonal projection, the residual must be perpendicular to the entire column space $\\mathcal{C}(\\mathbf{X})$, including each column individually. Algebraically: $\\mathbf{X}^\\top\\hat{\\boldsymbol{\\varepsilon}} = \\mathbf{X}^\\top(\\mathbf{y} - \\mathbf{X}\\hat{\\boldsymbol{\\beta}}) = \\mathbf{X}^\\top\\mathbf{y} - \\mathbf{X}^\\top\\mathbf{X}\\hat{\\boldsymbol{\\beta}} = \\mathbf{0}$ by the normal equations.',
        difficulty: 2
      },
      {
        id: 'ls-4',
        type: 'calculation',
        question: 'For simple linear regression with $\\bar{x} = 0$ (centered predictor), derive the formula for $\\hat{\\beta}_1$.',
        answer: 'With centered $x$, $\\mathbf{X}^\\top\\mathbf{X} = \\begin{pmatrix} n & 0 \\\\ 0 & \\sum x_i^2 \\end{pmatrix}$ and $\\mathbf{X}^\\top\\mathbf{y} = \\begin{pmatrix} \\sum y_i \\\\ \\sum x_i y_i \\end{pmatrix}$. Inverting and multiplying: $\\hat{\\beta}_1 = \\frac{\\sum x_i y_i}{\\sum x_i^2}$. This is the familiar formula $\\hat{\\beta}_1 = \\frac{\\sum(x_i - \\bar{x})(y_i - \\bar{y})}{\\sum(x_i - \\bar{x})^2}$ when we note that centering $x$ doesn\'t change the slope.',
        difficulty: 2
      },
      {
        id: 'ls-5',
        type: 'conceptual',
        question: 'Why is $\\hat{\\boldsymbol{\\beta}}$ called a "linear" estimator?',
        answer: '$\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{y} = \\mathbf{C}\\mathbf{y}$ where $\\mathbf{C} = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top$ is a fixed matrix (depends only on $\\mathbf{X}$, not on $\\mathbf{y}$). Thus $\\hat{\\boldsymbol{\\beta}}$ is a linear combination of the observations $y_1, \\ldots, y_n$. This linearity is crucial for deriving the distribution of $\\hat{\\boldsymbol{\\beta}}$ under normality.',
        difficulty: 1
      }
    ]
  },
  {
    id: 'estimator-properties',
    title: 'Properties of Estimators',
    order: 4,
    prerequisites: ['least-squares'],
    icon: 'BadgeCheck',
    estimatedMinutes: 60,
    concept: {
      title: 'Unbiasedness and Variance of OLS Estimators',
      sections: [
        {
          heading: 'Unbiasedness of OLS',
          content: 'The OLS estimator is unbiased under the Gauss-Markov assumptions:',
          latex: '\\mathbb{E}[\\hat{\\boldsymbol{\\beta}}] = \\mathbb{E}[(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{y}] = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbb{E}[\\mathbf{y}] = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{X}\\boldsymbol{\\beta} = \\boldsymbol{\\beta}',
          explanation: 'On average, OLS gives the true parameter values. This uses $\\mathbb{E}[\\mathbf{y}] = \\mathbf{X}\\boldsymbol{\\beta}$ and the fact that $\\mathbf{X}$ is treated as fixed.'
        },
        {
          heading: 'Variance-Covariance Matrix',
          content: 'The variance-covariance matrix of the OLS estimator is:',
          latex: '\\text{Var}(\\hat{\\boldsymbol{\\beta}}) = \\sigma^2(\\mathbf{X}^\\top\\mathbf{X})^{-1}',
          explanation: 'This tells us the precision of each coefficient estimate and their correlations. Larger values on the diagonal mean less precise estimates.'
        },
        {
          heading: 'Derivation of Variance',
          content: 'Using $\\text{Var}(\\mathbf{Ay}) = \\mathbf{A}\\text{Var}(\\mathbf{y})\\mathbf{A}^\\top$ with $\\mathbf{A} = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top$:',
          latex: '\\text{Var}(\\hat{\\boldsymbol{\\beta}}) = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top \\cdot \\sigma^2\\mathbf{I} \\cdot \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1} = \\sigma^2(\\mathbf{X}^\\top\\mathbf{X})^{-1}',
          explanation: 'The simplification uses $(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1} = (\\mathbf{X}^\\top\\mathbf{X})^{-1}$.'
        },
        {
          heading: 'Gauss-Markov Theorem',
          content: 'OLS is BLUE: Best Linear Unbiased Estimator',
          latex: '\\text{For any linear unbiased estimator } \\tilde{\\boldsymbol{\\beta}}: \\quad \\text{Var}(\\tilde{\\boldsymbol{\\beta}}) - \\text{Var}(\\hat{\\boldsymbol{\\beta}}) \\geq \\mathbf{0} \\text{ (positive semi-definite)}',
          explanation: 'Among all linear unbiased estimators, OLS has the smallest variance in every direction. This is optimal efficiency without requiring normality of errors.'
        },
        {
          heading: 'Estimating Sigma-Squared',
          content: 'The unbiased estimator of $\\sigma^2$ is:',
          latex: '\\hat{\\sigma}^2 = s^2 = \\frac{\\hat{\\boldsymbol{\\varepsilon}}^\\top\\hat{\\boldsymbol{\\varepsilon}}}{n - p} = \\frac{\\text{SSE}}{n - p} = \\frac{\\mathbf{y}^\\top\\mathbf{M}\\mathbf{y}}{n - p}',
          explanation: 'We divide by $n - p$ (not $n$) because we lose $p$ degrees of freedom estimating $\\boldsymbol{\\beta}$. This is related to $\\text{tr}(\\mathbf{M}) = n - p$.'
        }
      ]
    },
    visualization: {
      type: 'sampling-distribution',
      description: 'Simulation showing the sampling distribution of beta-hat. Users can generate repeated samples and see the histogram of estimates converging to the true value, illustrating unbiasedness.',
      parameters: ['true_beta', 'sample_size', 'sigma']
    },
    drills: [
      {
        id: 'ep-1',
        type: 'derivation',
        question: 'Prove that $\\mathbb{E}[\\hat{\\sigma}^2] = \\sigma^2$ (unbiasedness of the variance estimator).',
        answer: '$\\mathbb{E}[\\hat{\\boldsymbol{\\varepsilon}}^\\top\\hat{\\boldsymbol{\\varepsilon}}] = \\mathbb{E}[\\mathbf{y}^\\top\\mathbf{M}\\mathbf{y}] = \\mathbb{E}[\\text{tr}(\\mathbf{y}^\\top\\mathbf{M}\\mathbf{y})] = \\mathbb{E}[\\text{tr}(\\mathbf{M}\\mathbf{y}\\mathbf{y}^\\top)] = \\text{tr}(\\mathbf{M}\\mathbb{E}[\\mathbf{y}\\mathbf{y}^\\top])$. Using $\\mathbb{E}[\\mathbf{y}\\mathbf{y}^\\top] = \\text{Var}(\\mathbf{y}) + \\mathbb{E}[\\mathbf{y}]\\mathbb{E}[\\mathbf{y}]^\\top = \\sigma^2\\mathbf{I} + \\mathbf{X}\\boldsymbol{\\beta}\\boldsymbol{\\beta}^\\top\\mathbf{X}^\\top$ and $\\mathbf{M}\\mathbf{X} = \\mathbf{0}$, we get $\\text{tr}(\\mathbf{M}\\sigma^2\\mathbf{I}) = \\sigma^2\\text{tr}(\\mathbf{M}) = \\sigma^2(n-p)$. Thus $\\mathbb{E}[\\hat{\\sigma}^2] = \\frac{\\sigma^2(n-p)}{n-p} = \\sigma^2$.',
        difficulty: 3
      },
      {
        id: 'ep-2',
        type: 'conceptual',
        question: 'Explain intuitively why dividing SSE by $n-p$ instead of $n$ gives an unbiased estimate of $\\sigma^2$.',
        answer: 'We use $p$ parameters to fit the data, which makes residuals smaller than the true errors (the fitted line is "too close" to the data). On average, SSE underestimates the true sum of squared errors by a factor of $(n-p)/n$. Dividing by $n-p$ corrects this bias. Another view: we have effectively $n-p$ independent pieces of information left in the residuals.',
        difficulty: 2
      },
      {
        id: 'ep-3',
        type: 'calculation',
        question: 'For simple linear regression, what is $\\text{Var}(\\hat{\\beta}_1)$ in terms of $\\sigma^2$ and the $x_i$ values?',
        answer: 'From $(\\mathbf{X}^\\top\\mathbf{X})^{-1}$, the (2,2) element gives $\\text{Var}(\\hat{\\beta}_1) = \\frac{\\sigma^2}{\\sum_{i=1}^n(x_i - \\bar{x})^2} = \\frac{\\sigma^2}{S_{xx}}$. More spread in the $x$ values (larger $S_{xx}$) gives more precise slope estimates.',
        difficulty: 2
      },
      {
        id: 'ep-4',
        type: 'conceptual',
        question: 'What does "Best" mean in BLUE, and what is the practical implication?',
        answer: '"Best" means minimum variance among all linear unbiased estimators. The practical implication is efficiency: OLS gives the most precise estimates possible (smallest confidence intervals) without using distributional assumptions beyond Gauss-Markov. Any other linear unbiased estimator will have larger variance, meaning less reliable inference.',
        difficulty: 1
      }
    ]
  },
  {
    id: 'hypothesis-testing',
    title: 'Hypothesis Testing',
    order: 5,
    prerequisites: ['estimator-properties'],
    icon: 'FlaskConical',
    estimatedMinutes: 90,
    concept: {
      title: 'General Linear Hypothesis and F-Tests',
      sections: [
        {
          heading: 'General Linear Hypothesis',
          content: 'We test hypotheses of the form:',
          latex: 'H_0: \\mathbf{C}\\boldsymbol{\\beta} = \\mathbf{d} \\quad \\text{vs} \\quad H_1: \\mathbf{C}\\boldsymbol{\\beta} \\neq \\mathbf{d}',
          explanation: 'Here $\\mathbf{C}$ is a $q \\times p$ matrix of contrasts with rank $q$, and $\\mathbf{d}$ is a $q \\times 1$ vector. This framework includes testing single coefficients, multiple coefficients, and linear combinations.'
        },
        {
          heading: 'Distribution Under Normality',
          content: 'If $\\boldsymbol{\\varepsilon} \\sim N(\\mathbf{0}, \\sigma^2\\mathbf{I})$, then:',
          latex: '\\hat{\\boldsymbol{\\beta}} \\sim N(\\boldsymbol{\\beta}, \\sigma^2(\\mathbf{X}^\\top\\mathbf{X})^{-1})',
          explanation: 'Linear combinations of normal random variables are normal. This allows us to derive exact test statistics.'
        },
        {
          heading: 'The F-Statistic',
          content: 'The test statistic for $H_0: \\mathbf{C}\\boldsymbol{\\beta} = \\mathbf{d}$ is:',
          latex: 'F = \\frac{(\\mathbf{C}\\hat{\\boldsymbol{\\beta}} - \\mathbf{d})^\\top[\\mathbf{C}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{C}^\\top]^{-1}(\\mathbf{C}\\hat{\\boldsymbol{\\beta}} - \\mathbf{d}) / q}{\\hat{\\sigma}^2}',
          explanation: 'Under $H_0$, this follows an $F_{q, n-p}$ distribution. Large values suggest the null hypothesis is false.'
        },
        {
          heading: 'Extra Sum of Squares Principle',
          content: 'Equivalently, we can compare full and reduced models:',
          latex: 'F = \\frac{(\\text{SSE}_R - \\text{SSE}_F) / q}{\\text{SSE}_F / (n-p)} = \\frac{(\\text{SSR}_F - \\text{SSR}_R) / q}{\\text{MSE}_F}',
          explanation: 'The numerator measures how much more variation the full model explains. If the extra parameters help, $\\text{SSE}_R - \\text{SSE}_F$ will be large.'
        },
        {
          heading: 't-Test as Special Case',
          content: 'For testing a single coefficient $H_0: \\beta_j = 0$:',
          latex: 't = \\frac{\\hat{\\beta}_j}{\\text{SE}(\\hat{\\beta}_j)} = \\frac{\\hat{\\beta}_j}{\\sqrt{\\hat{\\sigma}^2 [(\\mathbf{X}^\\top\\mathbf{X})^{-1}]_{jj}}} \\sim t_{n-p}',
          explanation: 'The t-test is equivalent to an F-test with $q=1$ since $t^2 = F$ when $q=1$.'
        }
      ]
    },
    visualization: {
      type: 'f-distribution',
      description: 'Interactive F-distribution plot. Users can adjust degrees of freedom and see critical regions. A slider shows where a calculated F-statistic falls and the corresponding p-value.',
      parameters: ['df1', 'df2', 'f_value']
    },
    drills: [
      {
        id: 'ht-1',
        type: 'application',
        question: 'Write the contrast matrix $\\mathbf{C}$ and vector $\\mathbf{d}$ for testing $H_0: \\beta_1 = \\beta_2$ in a model with intercept and two predictors.',
        answer: '$\\mathbf{C} = (0, 1, -1)$ and $\\mathbf{d} = 0$. This gives $\\mathbf{C}\\boldsymbol{\\beta} = \\beta_1 - \\beta_2$, and the null hypothesis is $\\beta_1 - \\beta_2 = 0$.',
        difficulty: 2
      },
      {
        id: 'ht-2',
        type: 'derivation',
        question: 'Show that $t^2 = F$ when testing a single coefficient (i.e., when $q = 1$).',
        answer: 'For $q=1$, $\\mathbf{C} = \\mathbf{c}^\\top$ (a row vector). Then $F = \\frac{(\\mathbf{c}^\\top\\hat{\\boldsymbol{\\beta}} - d)^2}{\\hat{\\sigma}^2 \\mathbf{c}^\\top(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{c}}$. For testing $\\beta_j = 0$, $\\mathbf{c}$ has 1 in position $j$ and 0 elsewhere, $d=0$. This gives $F = \\frac{\\hat{\\beta}_j^2}{\\hat{\\sigma}^2[(\\mathbf{X}^\\top\\mathbf{X})^{-1}]_{jj}} = t^2$.',
        difficulty: 2
      },
      {
        id: 'ht-3',
        type: 'conceptual',
        question: 'Why does the F-statistic follow an F-distribution under the null hypothesis? What are the two chi-squared components?',
        answer: 'Under normality, the numerator $(\\mathbf{C}\\hat{\\boldsymbol{\\beta}} - \\mathbf{d})^\\top[\\text{Var}(\\mathbf{C}\\hat{\\boldsymbol{\\beta}})]^{-1}(\\mathbf{C}\\hat{\\boldsymbol{\\beta}} - \\mathbf{d})$ follows $\\chi^2_q$ when $H_0$ is true (quadratic form of a normal vector). The denominator $(n-p)\\hat{\\sigma}^2/\\sigma^2 \\sim \\chi^2_{n-p}$ and is independent of the numerator. The ratio of two independent chi-squareds divided by their df gives the F.',
        difficulty: 3
      },
      {
        id: 'ht-4',
        type: 'application',
        question: 'You fit a regression with 5 predictors (plus intercept) on 50 observations. SSE = 100. You then drop 2 predictors and get SSE = 120. Calculate the F-statistic for testing whether those 2 predictors are jointly significant.',
        answer: '$F = \\frac{(120 - 100)/2}{100/(50-6)} = \\frac{20/2}{100/44} = \\frac{10}{2.27} = 4.4$. Compare to $F_{2,44}$ critical value. At $\\alpha = 0.05$, the critical value is approximately 3.21, so we reject $H_0$ and conclude the 2 predictors are jointly significant.',
        difficulty: 2
      }
    ]
  },
  {
    id: 'anova-regression',
    title: 'ANOVA & Regression',
    order: 6,
    prerequisites: ['hypothesis-testing'],
    icon: 'BarChart3',
    estimatedMinutes: 60,
    concept: {
      title: 'Partitioning Sums of Squares',
      sections: [
        {
          heading: 'The Fundamental Decomposition',
          content: 'Total variation in $\\mathbf{y}$ splits into explained and unexplained parts:',
          latex: '\\underbrace{\\|\\mathbf{y} - \\bar{y}\\mathbf{1}\\|^2}_{\\text{SST}} = \\underbrace{\\|\\hat{\\mathbf{y}} - \\bar{y}\\mathbf{1}\\|^2}_{\\text{SSR}} + \\underbrace{\\|\\mathbf{y} - \\hat{\\mathbf{y}}\\|^2}_{\\text{SSE}}',
          explanation: 'SST = Total Sum of Squares, SSR = Regression (Model) Sum of Squares, SSE = Error (Residual) Sum of Squares. This identity holds because $\\hat{\\mathbf{y}} - \\bar{y}\\mathbf{1}$ and $\\mathbf{y} - \\hat{\\mathbf{y}}$ are orthogonal.'
        },
        {
          heading: 'Degrees of Freedom',
          content: 'Each sum of squares has associated degrees of freedom:',
          latex: '(n-1) = (p-1) + (n-p)',
          explanation: 'SST has $n-1$ df (one lost for the mean), SSR has $p-1$ df (number of predictors), SSE has $n-p$ df. Mean squares are SS/df.'
        },
        {
          heading: 'The Overall F-Test',
          content: 'Testing whether any predictor matters:',
          latex: 'F = \\frac{\\text{SSR}/(p-1)}{\\text{SSE}/(n-p)} = \\frac{\\text{MSR}}{\\text{MSE}} \\sim F_{p-1, n-p} \\text{ under } H_0: \\beta_1 = \\cdots = \\beta_{p-1} = 0',
          explanation: 'This tests whether the model explains significantly more variation than just using the mean. Rejecting means at least one predictor is useful.'
        },
        {
          heading: 'Coefficient of Determination',
          content: 'The proportion of variance explained:',
          latex: 'R^2 = \\frac{\\text{SSR}}{\\text{SST}} = 1 - \\frac{\\text{SSE}}{\\text{SST}}',
          explanation: '$R^2$ ranges from 0 to 1. Higher values indicate better fit, but $R^2$ always increases with more predictors, motivating adjusted $R^2$.'
        },
        {
          heading: 'Adjusted R-Squared',
          content: 'Penalizing for model complexity:',
          latex: 'R^2_{\\text{adj}} = 1 - \\frac{\\text{SSE}/(n-p)}{\\text{SST}/(n-1)} = 1 - \\frac{\\text{MSE}}{\\text{MST}}',
          explanation: 'Adjusted $R^2$ can decrease when adding unhelpful predictors. It provides a fairer comparison between models with different numbers of predictors.'
        },
        {
          heading: 'ANOVA Table',
          content: 'The standard regression ANOVA table:',
          latex: '\\begin{array}{lcccc} \\text{Source} & \\text{df} & \\text{SS} & \\text{MS} & F \\\\ \\hline \\text{Regression} & p-1 & \\text{SSR} & \\text{SSR}/(p-1) & \\text{MSR}/\\text{MSE} \\\\ \\text{Error} & n-p & \\text{SSE} & \\text{SSE}/(n-p) & \\\\ \\hline \\text{Total} & n-1 & \\text{SST} & & \\end{array}',
          explanation: 'This table summarizes the variance decomposition and provides the F-test for overall model significance.'
        }
      ]
    },
    visualization: {
      type: 'variance-partition',
      description: 'Animated visualization showing SST being partitioned into SSR and SSE. Users can adjust model fit and see how the proportions change. Includes a real-time ANOVA table that updates.',
      parameters: ['model_complexity', 'noise_level']
    },
    drills: [
      {
        id: 'ar-1',
        type: 'derivation',
        question: 'Prove that $\\text{SST} = \\text{SSR} + \\text{SSE}$ using projection matrices.',
        answer: 'Let $\\mathbf{P}_1 = \\frac{1}{n}\\mathbf{1}\\mathbf{1}^\\top$ project onto the mean. $\\mathbf{y} - \\bar{y}\\mathbf{1} = (\\mathbf{I} - \\mathbf{P}_1)\\mathbf{y}$, $\\hat{\\mathbf{y}} - \\bar{y}\\mathbf{1} = (\\mathbf{P} - \\mathbf{P}_1)\\mathbf{y}$, $\\mathbf{y} - \\hat{\\mathbf{y}} = (\\mathbf{I} - \\mathbf{P})\\mathbf{y}$. Since $(\\mathbf{I} - \\mathbf{P}_1) = (\\mathbf{P} - \\mathbf{P}_1) + (\\mathbf{I} - \\mathbf{P})$ and these are orthogonal projections (onto orthogonal subspaces), by Pythagoras: $\\|(\\mathbf{I} - \\mathbf{P}_1)\\mathbf{y}\\|^2 = \\|(\\mathbf{P} - \\mathbf{P}_1)\\mathbf{y}\\|^2 + \\|(\\mathbf{I} - \\mathbf{P})\\mathbf{y}\\|^2$.',
        difficulty: 3
      },
      {
        id: 'ar-2',
        type: 'calculation',
        question: 'A regression has $n=25$, $p=4$ (including intercept), $R^2 = 0.60$. Calculate $R^2_{\\text{adj}}$.',
        answer: '$R^2_{\\text{adj}} = 1 - \\frac{(1-R^2)(n-1)}{n-p} = 1 - \\frac{(0.40)(24)}{21} = 1 - \\frac{9.6}{21} = 1 - 0.457 = 0.543$. The adjustment reduces $R^2$ from 0.60 to 0.543 to account for using 3 predictors.',
        difficulty: 1
      },
      {
        id: 'ar-3',
        type: 'calculation',
        question: 'Given: $n=30$, SST=500, SSE=200. Calculate the F-statistic for a model with 4 predictors (plus intercept).',
        answer: 'SSR = SST - SSE = 300. df for regression = $p-1 = 4$, df for error = $n-p = 30-5 = 25$. $F = \\frac{300/4}{200/25} = \\frac{75}{8} = 9.375$. This is highly significant against $F_{4,25}$.',
        difficulty: 2
      },
      {
        id: 'ar-4',
        type: 'conceptual',
        question: 'Why is $R^2$ guaranteed to increase (or stay the same) when adding predictors, even useless ones?',
        answer: 'Adding a predictor expands the column space of $\\mathbf{X}$, so $\\hat{\\mathbf{y}} = \\mathbf{P}\\mathbf{y}$ projects onto a larger subspace. The projection onto a larger subspace is always at least as close to $\\mathbf{y}$ as the projection onto a smaller subspace, so SSE can only decrease. Since SST is fixed, SSR = SST - SSE can only increase, and $R^2 = \\text{SSR}/\\text{SST}$ can only increase.',
        difficulty: 2
      }
    ]
  }
];

/**
 * Get module by ID
 */
export function getModuleById(id) {
  return curriculum.find(module => module.id === id) || null;
}

/**
 * Get prerequisites for a module
 */
export function getPrerequisites(moduleId) {
  const module = getModuleById(moduleId);
  if (!module) return [];
  return module.prerequisites.map(getModuleById).filter(Boolean);
}

/**
 * Check if module is unlocked based on mastery levels
 */
export function isModuleUnlocked(moduleId, masteryLevels) {
  const module = getModuleById(moduleId);
  if (!module) return false;
  if (module.prerequisites.length === 0) return true;

  return module.prerequisites.every(prereqId => {
    const mastery = masteryLevels[prereqId] || 0;
    return mastery >= 50;
  });
}

/**
 * Get all drills from all modules
 */
export function getAllDrills() {
  return curriculum.flatMap(module =>
    module.drills.map(drill => ({
      ...drill,
      moduleId: module.id,
      moduleTitle: module.title
    }))
  );
}

/**
 * Get module completion percentage
 */
export function getModuleProgress(moduleId, completedDrills) {
  const module = getModuleById(moduleId);
  if (!module) return 0;

  const moduleDrillIds = module.drills.map(d => d.id);
  const completed = moduleDrillIds.filter(id => completedDrills.includes(id));

  return Math.round((completed.length / moduleDrillIds.length) * 100);
}
