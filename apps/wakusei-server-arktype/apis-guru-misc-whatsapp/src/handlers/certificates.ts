import { os } from '@orpc/server'

export const postCertificatesExternal = os
  .route({
    method: 'POST',
    path: '/certificates/external',
    tags: ['Certificates'],
    summary: 'Upload-Certificate',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCertificatesExternalCa = os
  .route({
    method: 'GET',
    path: '/certificates/external/ca',
    tags: ['Certificates'],
    summary: 'Download-CA-Certificate',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCertificatesWebhooksCa = os
  .route({
    method: 'GET',
    path: '/certificates/webhooks/ca',
    tags: ['Certificates'],
    summary: 'Download Webhook CA Certificate',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCertificatesWebhooksCa = os
  .route({
    method: 'POST',
    path: '/certificates/webhooks/ca',
    tags: ['Certificates'],
    summary: 'Upload Webhook CA Certificate',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCertificatesWebhooksCa = os
  .route({
    method: 'DELETE',
    path: '/certificates/webhooks/ca',
    tags: ['Certificates'],
    summary: 'Delete Webhook CA Certificate',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
