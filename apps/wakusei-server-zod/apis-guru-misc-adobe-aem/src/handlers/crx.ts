import { os } from '@orpc/server'
import * as z from 'zod'
import { InstallStatusSchema } from '../components'

export const postCrxExplorerUiSetpasswordJsp = os
  .route({
    method: 'POST',
    path: '/crx/explorer/ui/setpassword.jsp',
    tags: ['crx'],
    successStatus: 201,
  })
  .input(z.object({ old: z.string(), plain: z.string(), verify: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrxPackmgrInstallstatusJsp = os
  .route({
    method: 'GET',
    path: '/crx/packmgr/installstatus.jsp',
    tags: ['crx'],
    successDescription: 'Retrieved CRX package manager install status',
  })
  .output(InstallStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrxPackmgrServiceJsp = os
  .route({ method: 'POST', path: '/crx/packmgr/service.jsp', tags: ['crx'], successStatus: 201 })
  .input(z.object({ cmd: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrxPackmgrServiceJsonPath = os
  .route({
    method: 'POST',
    path: '/crx/packmgr/service/.json/{path}',
    tags: ['crx'],
    successStatus: 201,
  })
  .input(
    z.object({
      path: z.string(),
      cmd: z.string(),
      groupName: z.string().exactOptional(),
      packageName: z.string().exactOptional(),
      packageVersion: z.string().exactOptional(),
      _charset_: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
      recursive: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrxPackmgrServiceScriptHtml = os
  .route({ method: 'GET', path: '/crx/packmgr/service/script.html', tags: ['crx'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrxPackmgrUpdateJsp = os
  .route({ method: 'POST', path: '/crx/packmgr/update.jsp', tags: ['crx'], successStatus: 201 })
  .input(
    z.object({
      groupName: z.string(),
      packageName: z.string(),
      version: z.string(),
      path: z.string(),
      filter: z.string().exactOptional(),
      _charset_: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrxServerCrxDefaultJcrRoot1Json = os
  .route({
    method: 'GET',
    path: '/crx/server/crx.default/jcr:root/.1.json',
    tags: ['crx'],
    successDescription: 'CRXDE is enabled',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
