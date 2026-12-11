module.exports = {
  platform: 'github',
  repositories: [
    'XPEHO/poc-renovate-java',
    'XPEHO/poc-renovate-node',
    'XPEHO/poc-renovate-python',
    'XPEHO/poc-renovate-rust',
  ],

  // Central management: target repos need no local renovate.json
  onboarding: false,
  requireConfig: 'ignored',

  extends: ['config:recommended'],
  timezone: 'Europe/Paris',

  // Security & review guardrails
  minimumReleaseAge: '7 days',
  automerge: false,
  dependencyDashboard: true,
  prConcurrentLimit: 4,
  prHourlyLimit: 4,
  vulnerabilityAlerts: {
    enabled: true,
  },

  packageRules: [
    {
      description: 'Exclude all major updates',
      matchUpdateTypes: ['major'],
      enabled: false,
    },
    {
      description: 'Group minor and patch updates into one PR per repository',
      matchUpdateTypes: ['minor', 'patch'],
      groupName: 'all non-major dependencies',
      groupSlug: 'all-minor-patch',
    },
  ],
};
