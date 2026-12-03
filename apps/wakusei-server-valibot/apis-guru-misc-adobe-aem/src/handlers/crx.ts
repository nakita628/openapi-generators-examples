import { os } from '@orpc/server'
import * as v from 'valibot'
import { InstallStatusSchema } from '../components'

export const postCrxExplorerUiSetpasswordJsp = os
  .route({
    method: 'POST',
    path: '/crx/explorer/ui/setpassword.jsp',
    tags: ['crx'],
    successStatus: 201,
  })
  .input(v.object({ old: v.string(), plain: v.string(), verify: v.string() }))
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
  .input(v.object({ cmd: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrxPackmgrServiceJsonPath = os
  .route({
    method: 'POST',
    path: '/crx/packmgr/service/.json/{path}',
    tags: ['crx'],
    successStatus: 201,
  })
  .input(
    v.object({
      path: v.string(),
      cmd: v.string(),
      groupName: v.optional(v.string()),
      packageName: v.optional(v.string()),
      packageVersion: v.optional(v.string()),
      _charset_: v.optional(v.string()),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      recursive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrxPackmgrServiceScriptHtml = os
  .route({ method: 'GET', path: '/crx/packmgr/service/script.html', tags: ['crx'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrxPackmgrUpdateJsp = os
  .route({ method: 'POST', path: '/crx/packmgr/update.jsp', tags: ['crx'], successStatus: 201 })
  .input(
    v.object({
      groupName: v.string(),
      packageName: v.string(),
      version: v.string(),
      path: v.string(),
      filter: v.optional(v.string()),
      _charset_: v.optional(v.string()),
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
