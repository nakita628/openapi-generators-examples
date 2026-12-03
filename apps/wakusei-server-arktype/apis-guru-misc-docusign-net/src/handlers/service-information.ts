import { os } from '@orpc/server'

export const getServiceInformation = os
  .route({
    method: 'GET',
    path: '/service_information',
    tags: ['Services'],
    summary: 'Retrieves the available REST API versions.',
    description:
      'Retrieves the available REST API versions.\n\nDocuSign Production system: https://www.docusign.net/restapi/service_information\nDocuSign Demo system: https://demo.docusign.net/restapi/service_information\n\nYou do not need an integration key to view the REST API versions and resources.',
    successDescription: 'Successful response.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
