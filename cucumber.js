const bddRequire = [
    'automation/bdd/support/world.js',
    'automation/bdd/support/hooks.js',
    'automation/bdd/step-definitions/**/*.js',
];

module.exports = {
    default: {
        format: ['progress'],
        formatOptions: { snippetInterface: 'async-await' },
        paths: ['automation/bdd/features/**/*.feature'],
        require: bddRequire,
        publishQuiet: true,
        parallel: 1,
    },
    login: {
        format: ['progress'],
        formatOptions: { snippetInterface: 'async-await' },
        paths: ['automation/bdd/features/login.feature'],
        require: bddRequire,
        publishQuiet: true,
        parallel: 1,
    },
};
