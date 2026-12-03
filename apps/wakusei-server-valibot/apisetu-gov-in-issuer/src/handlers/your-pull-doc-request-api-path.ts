import { os } from '@orpc/server'

export const postYourPullDOCRequestAPIPath = os
  .route({
    method: 'POST',
    path: '/Your Pull DOC Request API Path',
    tags: ['APIs'],
    summary: 'Pull Doc Request API.',
    description:
      'The Pull Doc Request API has to be implemented by the issuers and will be consumed by Digital Locker system. This API will be invoked when the resident clicks on the URI displayed in the Issued documents section of DigLocker. The issuer API will by sending the certificate data. The certificate data should be sent in one of the two formats depending on the request send by Digital Locker:|- a. PDF document format b. XML format for machine readable metadata',
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
