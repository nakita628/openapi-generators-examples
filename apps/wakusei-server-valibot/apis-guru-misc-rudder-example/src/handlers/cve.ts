import { os } from '@orpc/server'
import * as v from 'valibot'
import { CveCheckSchema, CveDetailsSchema } from '../components'

export const getCve = os
  .route({
    method: 'GET',
    path: '/cve',
    tags: ['🧩 CVE'],
    summary: 'Get all CVE details',
    description: 'Get all CVE details',
    successDescription: 'CVE check result',
  })
  .output(
    v.object({
      action: v.pipe(v.literal('getAllCve'), v.description('The id of the action')),
      data: v.object({ CVEs: v.array(CveDetailsSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCveCheck = os
  .route({
    method: 'POST',
    path: '/cve/check',
    tags: ['🧩 CVE'],
    summary: 'Trigger a CVE check',
    description: 'Trigger a CVE check',
    successDescription: 'CVE check result',
  })
  .output(
    v.object({
      action: v.pipe(v.literal('checkCVE'), v.description('The id of the action')),
      data: v.object({ cveChecks: v.array(CveCheckSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCveCheckConfig = os
  .route({
    method: 'GET',
    path: '/cve/check/config',
    tags: ['🧩 CVE'],
    summary: 'Get CVE check config',
    description: 'Get CVE check config',
    successDescription: 'CVE check config',
  })
  .output(
    v.object({
      action: v.pipe(v.literal('getCVECheckConfiguration'), v.description('The id of the action')),
      data: v.partial(
        v.object({
          apiKey: v.pipe(
            v.string(),
            v.description('Token used by to contact the API to check CVE'),
          ),
          url: v.pipe(
            v.string(),
            v.description('Url used to check CVE'),
            v.metadata({ examples: ['https://api.rudder.io/cve/v1/'] }),
          ),
        }),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCveCheckConfig = os
  .route({
    method: 'POST',
    path: '/cve/check/config',
    tags: ['🧩 CVE'],
    summary: 'Update cve check config',
    description: 'Update cve check config',
    successDescription: 'new CVE check config',
  })
  .input(
    v.pipe(
      v.partial(
        v.object({
          apiKey: v.pipe(
            v.string(),
            v.description('Token used by to contact the API to check CVE'),
          ),
          url: v.pipe(
            v.string(),
            v.description('Url used to check CVE'),
            v.metadata({ examples: ['https://api.rudder.io/cve/v1/'] }),
          ),
        }),
      ),
      v.description('CVE check config'),
    ),
  )
  .output(
    v.object({
      action: v.pipe(
        v.literal('updateCVECheckConfiguration'),
        v.description('The id of the action'),
      ),
      data: v.partial(
        v.object({
          apiKey: v.pipe(
            v.string(),
            v.description('Token used by to contact the API to check CVE'),
          ),
          url: v.pipe(
            v.string(),
            v.description('Url used to check CVE'),
            v.metadata({ examples: ['https://api.rudder.io/cve/v1/'] }),
          ),
        }),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCveCheckLast = os
  .route({
    method: 'GET',
    path: '/cve/check/last',
    tags: ['🧩 CVE'],
    summary: 'Get last CVE check result',
    description: 'Get last CVE check result',
    successDescription: 'Last CVE check',
  })
  .output(
    v.object({
      action: v.pipe(v.literal('getLastCVECheck'), v.description('The id of the action')),
      data: v.object({ CVEChecks: v.array(CveCheckSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCveList = os
  .route({
    method: 'POST',
    path: '/cve/list',
    tags: ['🧩 CVE'],
    summary: 'Get a list of CVE details',
    description: 'Get CVE details, from a list passed as parameter',
    successDescription: 'CVE list',
  })
  .input(
    v.pipe(
      v.partial(
        v.object({
          cveIds: v.array(
            v.pipe(
              v.string(),
              v.description('CVE id'),
              v.metadata({ examples: ['CVE-2019-5953'] }),
            ),
          ),
        }),
      ),
      v.description('cveList'),
    ),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('getCVEList'), v.description('The id of the action')),
      data: v.object({ CVEs: v.array(CveDetailsSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCveUpdate = os
  .route({
    method: 'POST',
    path: '/cve/update/',
    tags: ['🧩 CVE'],
    summary: 'Update CVE database from remote source',
    description: 'Update CVE database from remote source',
    successDescription: 'updated CVE count',
  })
  .input(
    v.pipe(
      v.partial(
        v.object({
          url: v.pipe(
            v.string(),
            v.description('Url used to update CVE, will default to one set in config'),
            v.metadata({ examples: ['https://nvd.nist.gov/feeds/json/cve/1.1'] }),
          ),
          years: v.array(
            v.pipe(
              v.string(),
              v.description('Year of the CVE archive to download'),
              v.metadata({ examples: ['2019'] }),
            ),
          ),
        }),
      ),
      v.description('CVE update config'),
    ),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('updateCVE'), v.description('The id of the action')),
      data: v.object({
        CVEs: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCveUpdateFs = os
  .route({
    method: 'POST',
    path: '/cve/update/fs',
    tags: ['🧩 CVE'],
    summary: 'Update CVE database from file system',
    description: 'Update CVE database from file system',
    successDescription: 'updated CVE count',
  })
  .output(
    v.object({
      action: v.pipe(v.literal('readCVEfromFS'), v.description('The id of the action')),
      data: v.object({
        CVEs: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
