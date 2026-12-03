import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ApiResponseSchema, FindingsSchema, ScanDefinitionSchema } from './components'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['patrowl-engine'],
      summary: 'Index page',
      description: 'Return index page',
      successDescription: 'successful operation',
    })
    .output(ApiResponseSchema),
  getClean: oc
    .route({
      method: 'GET',
      path: '/clean',
      tags: ['patrowl-engine'],
      summary: 'Clean all scans',
      description: 'Clean all current scans.',
      successDescription: 'successful operation',
    })
    .output(ApiResponseSchema),
  getCleanScanId: oc
    .route({
      method: 'GET',
      path: '/clean/{scanId}',
      tags: ['patrowl-engine'],
      summary: 'Clean scan',
      description: 'Clean scan identified by id.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        scanId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ApiResponseSchema),
  getGetfindingsScanId: oc
    .route({
      method: 'GET',
      path: '/getfindings/{scanId}',
      tags: ['patrowl-engine'],
      summary: 'Get findings on finished scans',
      description: 'Get findings on finished scans.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        scanId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(FindingsSchema),
  getInfo: oc
    .route({
      method: 'GET',
      path: '/info',
      tags: ['patrowl-engine'],
      summary: 'Engine info page',
      description: 'Return information on engine.',
      successDescription: 'successful operation',
    })
    .output(ApiResponseSchema),
  getLiveness: oc.route({
    method: 'GET',
    path: '/liveness',
    tags: ['patrowl-engine'],
    summary: 'Liveness page',
    description: 'Return liveness page',
    successDescription: 'successful operation',
  }),
  getReadiness: oc.route({
    method: 'GET',
    path: '/readiness',
    tags: ['patrowl-engine'],
    summary: 'Readiness page',
    description: 'Return liveness page',
    successDescription: 'successful operation',
  }),
  getReloadconfig: oc
    .route({
      method: 'GET',
      path: '/reloadconfig',
      tags: ['patrowl-engine'],
      summary: 'Configuration reloading page',
      description: 'Reload the configuration file.',
      successDescription: 'successful operation',
    })
    .output(ApiResponseSchema),
  postStartscan: oc
    .route({
      method: 'POST',
      path: '/startscan',
      tags: ['patrowl-engine'],
      summary: 'Start a new scan',
      description: 'Start a new scan.',
      successDescription: 'successful operation',
    })
    .input(ScanDefinitionSchema)
    .output(ApiResponseSchema),
  getStatus: oc
    .route({
      method: 'GET',
      path: '/status',
      tags: ['patrowl-engine'],
      summary: 'Status on all scans',
      description: 'Status all current scans.',
      successDescription: 'successful operation',
    })
    .output(ApiResponseSchema),
  getStatusScanId: oc
    .route({
      method: 'GET',
      path: '/status/{scanId}',
      tags: ['patrowl-engine'],
      summary: 'Status of a scan',
      description: 'Status of a scan identified by id.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        scanId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ApiResponseSchema),
  getStopScanId: oc
    .route({
      method: 'GET',
      path: '/stop/{scanId}',
      tags: ['patrowl-engine'],
      summary: 'Stop a scan',
      description: 'Stop a scan identified by id.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        scanId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ApiResponseSchema),
  getStopscans: oc
    .route({
      method: 'GET',
      path: '/stopscans',
      tags: ['patrowl-engine'],
      summary: 'Stop all scans',
      description: 'Stop all current scans.',
      successDescription: 'successful operation',
    })
    .output(ApiResponseSchema),
  getTest: oc.route({
    method: 'GET',
    path: '/test',
    tags: ['patrowl-engine'],
    summary: 'Test page',
    description: 'Return test page',
    successDescription: 'successful operation',
  }),
}
