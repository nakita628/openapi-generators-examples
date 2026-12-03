import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCertificatesExternal = os.postCertificatesExternal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCertificatesExternalCa = os.getCertificatesExternalCa.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCertificatesWebhooksCa = os.getCertificatesWebhooksCa.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCertificatesWebhooksCa = os.postCertificatesWebhooksCa.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCertificatesWebhooksCa = os.deleteCertificatesWebhooksCa.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
