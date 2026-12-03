import { os } from '@orpc/server'
import { type } from 'arktype'
import { InstallStatusSchema } from '../components'

export const postCrxExplorerUiSetpasswordJsp = os
  .route({
    method: 'POST',
    path: '/crx/explorer/ui/setpassword.jsp',
    tags: ['crx'],
    successStatus: 201,
  })
  .input(type({ old: type('string'), plain: type('string'), verify: type('string') }))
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
  .input(type({ cmd: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrxPackmgrServiceJsonPath = os
  .route({
    method: 'POST',
    path: '/crx/packmgr/service/.json/{path}',
    tags: ['crx'],
    successStatus: 201,
  })
  .input(
    type({
      path: type('string'),
      cmd: type('string'),
      'groupName?': type('string'),
      'packageName?': type('string'),
      'packageVersion?': type('string'),
      '_charset_?': type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      groupName: type('string'),
      packageName: type('string'),
      version: type('string'),
      path: type('string'),
      'filter?': type('string'),
      '_charset_?': type('string'),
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
