import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCertificateBasedAuthConfiguration = os.getCertificateBasedAuthConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCertificateBasedAuthConfiguration =
  os.postCertificateBasedAuthConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCertificateBasedAuthConfigurationCount =
  os.getCertificateBasedAuthConfigurationCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId =
  os.getCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId =
  os.deleteCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId =
  os.patchCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
