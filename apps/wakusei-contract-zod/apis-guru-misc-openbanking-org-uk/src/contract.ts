import { oc } from '@orpc/contract'

export const contract = {
  getAtms: oc.route({
    method: 'GET',
    path: '/atms',
    tags: ['ATM'],
    description: 'Gets a list of all `ATM` objects.',
    successDescription: 'Successful response with a list of `ATM` data',
  }),
  getBranches: oc.route({
    method: 'GET',
    path: '/branches',
    tags: ['Branch'],
    description: 'Gets a list of all `Branch` objects.',
    successDescription: 'Successful response with a list of `Branch` data',
  }),
  getBusinessCurrentAccounts: oc.route({
    method: 'GET',
    path: '/business-current-accounts',
    tags: ['BCA'],
    description: 'Gets a list of all `Branch Current Account` objects.',
    successDescription: 'Successful response with a list of `Branch Current Account` data',
  }),
  getCommercialCreditCards: oc.route({
    method: 'GET',
    path: '/commercial-credit-cards',
    tags: ['CCC'],
    description: 'Gets a list of all `Commerical Credit Card` objects.',
    successDescription: 'Successful response with a list of `Commercial Credit Card` data',
  }),
  getPersonalCurrentAccounts: oc.route({
    method: 'GET',
    path: '/personal-current-accounts',
    tags: ['PCA'],
    description: 'Gets a list of all `Personal Current Account` objects.',
    successDescription: 'Successful response with a list of `Personal Current Account` data',
  }),
  getUnsecuredSmeLoans: oc.route({
    method: 'GET',
    path: '/unsecured-sme-loans',
    tags: ['SME'],
    description: 'Gets a list of all `Unsercured SME Lending` objects.',
    successDescription: 'Successful response with a list of `Unsecured SME Lending` data',
  }),
}
