import { os } from '@orpc/server'
import { SandboxUserCompanyCreateSchema, SandboxUserCompanySchema } from '../components'

export const postSandboxUserCompany = os
  .route({
    method: 'POST',
    path: '/sandbox-user-company',
    tags: ['sandbox-user-company'],
    description: 'Used to create a sandbox userCompany.',
    successDescription: 'Used to create a sandbox userCompany.',
  })
  .input(SandboxUserCompanySchema)
  .output(SandboxUserCompanyCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
