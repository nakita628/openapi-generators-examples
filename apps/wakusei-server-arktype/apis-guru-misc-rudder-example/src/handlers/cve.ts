import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      action: type("'getAllCve'").describe('The id of the action'),
      data: type({ CVEs: type(CveDetailsSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'checkCVE'").describe('The id of the action'),
      data: type({ cveChecks: type(CveCheckSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'getCVECheckConfiguration'").describe('The id of the action'),
      data: type({
        'apiKey?': type('string').describe('Token used by to contact the API to check CVE'),
        'url?': type('string').describe('Url used to check CVE'),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      'apiKey?': type('string').describe('Token used by to contact the API to check CVE'),
      'url?': type('string').describe('Url used to check CVE'),
    }).describe('CVE check config'),
  )
  .output(
    type({
      action: type("'updateCVECheckConfiguration'").describe('The id of the action'),
      data: type({
        'apiKey?': type('string').describe('Token used by to contact the API to check CVE'),
        'url?': type('string').describe('Url used to check CVE'),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'getLastCVECheck'").describe('The id of the action'),
      data: type({ CVEChecks: type(CveCheckSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
  .input(type({ 'cveIds?': type(type('string').describe('CVE id')).array() }).describe('cveList'))
  .output(
    type({
      action: type("'getCVEList'").describe('The id of the action'),
      data: type({ CVEs: type(CveDetailsSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      'url?': type('string').describe('Url used to update CVE, will default to one set in config'),
      'years?': type(type('string').describe('Year of the CVE archive to download')).array(),
    }).describe('CVE update config'),
  )
  .output(
    type({
      action: type("'updateCVE'").describe('The id of the action'),
      data: type({ CVEs: 'number.integer' }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'readCVEfromFS'").describe('The id of the action'),
      data: type({ CVEs: 'number.integer' }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
