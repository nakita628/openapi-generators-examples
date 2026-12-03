import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AppConnectionSchema,
  EmbeddingInputSchema,
  FlowRunSchema,
  GitRepoSchema,
  ProjectReleaseSchema,
  ProjectSchema,
  UserInvitationSchema,
  UserSchema,
  VariableSchema,
} from '../components'

export const getV1Folders = os
  .route({
    method: 'GET',
    path: '/v1/folders',
    tags: ['folders'],
    description: 'List folders',
    successDescription: 'Default Response',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': type('string'),
      projectId: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Folders = os
  .route({
    method: 'POST',
    path: '/v1/folders',
    tags: ['folders'],
    description: 'Create a new folder',
    successDescription: 'Default Response',
  })
  .input(type({ displayName: 'string', projectId: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FoldersId = os
  .route({
    method: 'GET',
    path: '/v1/folders/{id}',
    tags: ['folders'],
    description: 'Get a folder by id',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FoldersId = os
  .route({
    method: 'POST',
    path: '/v1/folders/{id}',
    tags: ['folders'],
    description: 'Update an existing folder',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string'), displayName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1FoldersId = os
  .route({
    method: 'DELETE',
    path: '/v1/folders/{id}',
    tags: ['folders'],
    description: 'Delete a folder',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Flows = os
  .route({
    method: 'GET',
    path: '/v1/flows',
    tags: ['flows'],
    description: 'List flows',
    successDescription: 'Default Response',
  })
  .input(
    type({
      'folderId?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': type('string'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ENABLED' | 'DISABLED'").array(),
      ),
      projectId: type('string'),
      'name?': type('string'),
      'agentExternalIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'versionState?': type("'LOCKED' | 'DRAFT'"),
      'connectionExternalIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'externalIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type({
      data: type(
        type({
          id: 'string',
          created: 'string',
          updated: 'string',
          projectId: 'string',
          externalId: 'string',
          'ownerId?': 'string | null',
          'folderId?': 'string | null',
          status: "'ENABLED' | 'DISABLED'",
          'publishedVersionId?': 'string | null',
          'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
          operationStatus: "'NONE' | 'DELETING' | 'ENABLING' | 'DISABLING'",
          'timeSavedPerRun?': 'number | null',
          'templateId?': 'string | null',
          version: type({
            id: 'string',
            created: 'string',
            updated: 'string',
            flowId: 'string',
            displayName: 'string',
            trigger: type(
              type({
                name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: 'boolean',
                displayName: 'string',
                'nextAction?': 'unknown',
                lastUpdatedDate: 'string',
                type: "'PIECE_TRIGGER'",
                settings: type({
                  'sampleData?': type({
                    'sampleDataFileId?': 'string',
                    'sampleDataInputFileId?': 'string',
                    'lastTestDate?': 'string',
                    '+': 'reject',
                  }),
                  propertySettings: type({
                    '[string]': type({
                      type: "'MANUAL' | 'DYNAMIC'",
                      'schema?': 'unknown',
                      '+': 'reject',
                    }),
                  }),
                  'customLogoUrl?': 'string',
                  pieceName: 'string',
                  pieceVersion: type('string').and(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                  'triggerName?': 'string',
                  input: type({ '[string]': 'unknown' }),
                  '+': 'reject',
                }),
                '+': 'reject',
              }),
            ).or(
              type({
                name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: 'boolean',
                displayName: 'string',
                'nextAction?': 'unknown',
                lastUpdatedDate: 'string',
                type: "'EMPTY'",
                settings: 'unknown',
                '+': 'reject',
              }),
            ),
            'updatedBy?': 'string | null',
            valid: 'boolean',
            'schemaVersion?': 'string | null',
            agentIds: 'string[]',
            state: "'LOCKED' | 'DRAFT'",
            connectionIds: 'string[]',
            'backupFiles?': type(type({ '[string]': 'string' })).or('null'),
            notes: type(
              type({
                id: 'string',
                content: 'string',
                'ownerId?': 'string | null',
                color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
                position: type({ x: 'number', y: 'number', '+': 'reject' }),
                size: type({ width: 'number', height: 'number', '+': 'reject' }),
                createdAt: 'string',
                updatedAt: 'string',
                '+': 'reject',
              }),
            ).array(),
            '+': 'reject',
          }),
          'triggerSource?': type({
            'schedule?': type(
              type({
                type: "'CRON_EXPRESSION'",
                cronExpression: 'string',
                timezone: 'string',
                '+': 'reject',
              }),
            ).or('null'),
            '+': 'reject',
          }),
          '+': 'reject',
        }),
      ).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Flows = os
  .route({
    method: 'POST',
    path: '/v1/flows',
    tags: ['flows'],
    description: 'Create a flow',
    successStatus: 201,
    successDescription: 'Default Response',
  })
  .input(
    type({
      displayName: 'string',
      'folderId?': 'string',
      'folderName?': 'string',
      projectId: 'string',
      'templateId?': 'string',
      'metadata?': type({ '[string]': 'unknown' }),
    }),
  )
  .output(
    type({
      id: 'string',
      created: 'string',
      updated: 'string',
      projectId: 'string',
      externalId: 'string',
      'ownerId?': 'string | null',
      'folderId?': 'string | null',
      status: "'ENABLED' | 'DISABLED'",
      'publishedVersionId?': 'string | null',
      'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
      operationStatus: "'NONE' | 'DELETING' | 'ENABLING' | 'DISABLING'",
      'timeSavedPerRun?': 'number | null',
      'templateId?': 'string | null',
      version: type({
        id: 'string',
        created: 'string',
        updated: 'string',
        flowId: 'string',
        displayName: 'string',
        trigger: type(
          type({
            name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
            valid: 'boolean',
            displayName: 'string',
            'nextAction?': 'unknown',
            lastUpdatedDate: 'string',
            type: "'PIECE_TRIGGER'",
            settings: type({
              'sampleData?': type({
                'sampleDataFileId?': 'string',
                'sampleDataInputFileId?': 'string',
                'lastTestDate?': 'string',
                '+': 'reject',
              }),
              propertySettings: type({
                '[string]': type({
                  type: "'MANUAL' | 'DYNAMIC'",
                  'schema?': 'unknown',
                  '+': 'reject',
                }),
              }),
              'customLogoUrl?': 'string',
              pieceName: 'string',
              pieceVersion: type('string').and(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
              'triggerName?': 'string',
              input: type({ '[string]': 'unknown' }),
              '+': 'reject',
            }),
            '+': 'reject',
          }),
        ).or(
          type({
            name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
            valid: 'boolean',
            displayName: 'string',
            'nextAction?': 'unknown',
            lastUpdatedDate: 'string',
            type: "'EMPTY'",
            settings: 'unknown',
            '+': 'reject',
          }),
        ),
        'updatedBy?': 'string | null',
        valid: 'boolean',
        'schemaVersion?': 'string | null',
        agentIds: 'string[]',
        state: "'LOCKED' | 'DRAFT'",
        connectionIds: 'string[]',
        'backupFiles?': type(type({ '[string]': 'string' })).or('null'),
        notes: type(
          type({
            id: 'string',
            content: 'string',
            'ownerId?': 'string | null',
            color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
            position: type({ x: 'number', y: 'number', '+': 'reject' }),
            size: type({ width: 'number', height: 'number', '+': 'reject' }),
            createdAt: 'string',
            updatedAt: 'string',
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
      'triggerSource?': type({
        'schedule?': type(
          type({
            type: "'CRON_EXPRESSION'",
            cronExpression: 'string',
            timezone: 'string',
            '+': 'reject',
          }),
        ).or('null'),
        '+': 'reject',
      }),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FlowsId = os
  .route({
    method: 'GET',
    path: '/v1/flows/{id}',
    tags: ['flows'],
    description: 'Get a flow by id',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/), 'versionId?': type('string') }))
  .output(
    type({
      id: 'string',
      created: 'string',
      updated: 'string',
      projectId: 'string',
      externalId: 'string',
      'ownerId?': 'string | null',
      'folderId?': 'string | null',
      status: "'ENABLED' | 'DISABLED'",
      'publishedVersionId?': 'string | null',
      'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
      operationStatus: "'NONE' | 'DELETING' | 'ENABLING' | 'DISABLING'",
      'timeSavedPerRun?': 'number | null',
      'templateId?': 'string | null',
      version: type({
        id: 'string',
        created: 'string',
        updated: 'string',
        flowId: 'string',
        displayName: 'string',
        trigger: type(
          type({
            name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
            valid: 'boolean',
            displayName: 'string',
            'nextAction?': 'unknown',
            lastUpdatedDate: 'string',
            type: "'PIECE_TRIGGER'",
            settings: type({
              'sampleData?': type({
                'sampleDataFileId?': 'string',
                'sampleDataInputFileId?': 'string',
                'lastTestDate?': 'string',
                '+': 'reject',
              }),
              propertySettings: type({
                '[string]': type({
                  type: "'MANUAL' | 'DYNAMIC'",
                  'schema?': 'unknown',
                  '+': 'reject',
                }),
              }),
              'customLogoUrl?': 'string',
              pieceName: 'string',
              pieceVersion: type('string').and(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
              'triggerName?': 'string',
              input: type({ '[string]': 'unknown' }),
              '+': 'reject',
            }),
            '+': 'reject',
          }),
        ).or(
          type({
            name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
            valid: 'boolean',
            displayName: 'string',
            'nextAction?': 'unknown',
            lastUpdatedDate: 'string',
            type: "'EMPTY'",
            settings: 'unknown',
            '+': 'reject',
          }),
        ),
        'updatedBy?': 'string | null',
        valid: 'boolean',
        'schemaVersion?': 'string | null',
        agentIds: 'string[]',
        state: "'LOCKED' | 'DRAFT'",
        connectionIds: 'string[]',
        'backupFiles?': type(type({ '[string]': 'string' })).or('null'),
        notes: type(
          type({
            id: 'string',
            content: 'string',
            'ownerId?': 'string | null',
            color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
            position: type({ x: 'number', y: 'number', '+': 'reject' }),
            size: type({ width: 'number', height: 'number', '+': 'reject' }),
            createdAt: 'string',
            updatedAt: 'string',
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
      'triggerSource?': type({
        'schedule?': type(
          type({
            type: "'CRON_EXPRESSION'",
            cronExpression: 'string',
            timezone: 'string',
            '+': 'reject',
          }),
        ).or('null'),
        '+': 'reject',
      }),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FlowsId = os
  .route({
    method: 'POST',
    path: '/v1/flows/{id}',
    tags: ['flows'],
    description: 'Apply an operation to a flow',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1FlowsId = os
  .route({
    method: 'DELETE',
    path: '/v1/flows/{id}',
    tags: ['flows'],
    description: 'Delete a flow',
    successStatus: 204,
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FlowsIdTemplate = os
  .route({
    method: 'GET',
    path: '/v1/flows/{id}/template',
    tags: ['flows'],
    description: 'Export flow as template',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/), 'versionId?': type('string') }))
  .output(
    type({
      name: 'string',
      type: "'OFFICIAL' | 'SHARED' | 'CUSTOM'",
      summary: 'string',
      description: 'string',
      tags: type(
        type({
          title: 'string',
          color: type('string').and(/^#[0-9A-Fa-f]{6}$/),
          'icon?': 'string',
          '+': 'reject',
        }),
      ).array(),
      'blogUrl?': 'string | null',
      'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
      author: 'string',
      categories: 'string[]',
      pieces: 'string[]',
      'flows?': type(
        type({
          displayName: 'string',
          trigger: type(
            type({
              name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: 'boolean',
              displayName: 'string',
              'nextAction?': 'unknown',
              lastUpdatedDate: 'string',
              type: "'PIECE_TRIGGER'",
              settings: type({
                'sampleData?': type({
                  'sampleDataFileId?': 'string',
                  'sampleDataInputFileId?': 'string',
                  'lastTestDate?': 'string',
                  '+': 'reject',
                }),
                propertySettings: type({
                  '[string]': type({
                    type: "'MANUAL' | 'DYNAMIC'",
                    'schema?': 'unknown',
                    '+': 'reject',
                  }),
                }),
                'customLogoUrl?': 'string',
                pieceName: 'string',
                pieceVersion: type('string').and(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                'triggerName?': 'string',
                input: type({ '[string]': 'unknown' }),
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).or(
            type({
              name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: 'boolean',
              displayName: 'string',
              'nextAction?': 'unknown',
              lastUpdatedDate: 'string',
              type: "'EMPTY'",
              settings: 'unknown',
              '+': 'reject',
            }),
          ),
          valid: 'boolean',
          'schemaVersion?': 'string | null',
          'description?': 'string',
          'notes?': type(
            type({
              id: 'string',
              content: 'string',
              'ownerId?': 'string | null',
              color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
              position: type({ x: 'number', y: 'number', '+': 'reject' }),
              size: type({ width: 'number', height: 'number', '+': 'reject' }),
              createdAt: 'string',
              updatedAt: 'string',
              '+': 'reject',
            }),
          ).array(),
          '+': 'reject',
        }),
      ).array(),
      'tables?': type(
        type({
          name: 'string',
          externalId: 'string',
          fields: type(
            type({
              name: 'string',
              type: 'string',
              'data?': type(
                type({
                  options: type(type({ value: 'string', '+': 'reject' })).array(),
                  '+': 'reject',
                }),
              ).or('null'),
              externalId: 'string',
              '+': 'reject',
            }),
          ).array(),
          'status?': 'string | null',
          'trigger?': 'string | null',
          'data?': type(
            type({
              type: "'CSV'",
              rows: type(
                type(type({ fieldId: 'string', value: 'string', '+': 'reject' })).array(),
              ).array(),
              '+': 'reject',
            }),
          ).or('null'),
          '+': 'reject',
        }),
      ).array(),
      status: "'PUBLISHED' | 'ARCHIVED'",
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SampleDataTestStep = os
  .route({
    method: 'POST',
    path: '/v1/sample-data/test-step',
    tags: ['sample-data'],
    successDescription: 'Default Response',
  })
  .input(type({ projectId: 'string', flowVersionId: 'string', stepName: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SampleData = os
  .route({
    method: 'GET',
    path: '/v1/sample-data',
    tags: ['sample-data'],
    successDescription: 'Default Response',
  })
  .input(
    type({
      flowId: type('string'),
      flowVersionId: type('string'),
      stepName: type('string'),
      projectId: type('string'),
      type: type("'INPUT' | 'OUTPUT'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FlowRuns = os
  .route({
    method: 'GET',
    path: '/v1/flow-runs',
    tags: ['flow-runs'],
    description: 'List Flow Runs',
    successDescription: 'Default Response',
  })
  .input(
    type({
      'flowId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
      ),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'FAILED' | 'QUOTA_EXCEEDED' | 'INTERNAL_ERROR' | 'PAUSED' | 'QUEUED' | 'RUNNING' | 'SUCCEEDED' | 'MEMORY_LIMIT_EXCEEDED' | 'TIMEOUT' | 'CANCELED' | 'LOG_SIZE_EXCEEDED'",
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': type('string'),
      'createdAfter?': type('string'),
      'createdBefore?': type('string'),
      projectId: type('string').and(/^[0-9a-zA-Z]{21}$/),
      'failedStepName?': type('string'),
      'flowRunIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
      ),
      includeArchived: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      data: type(
        type({
          id: 'string',
          created: 'string',
          updated: 'string',
          projectId: 'string',
          flowId: 'string',
          'parentRunId?': 'string',
          failParentOnFailure: 'boolean',
          'triggeredBy?': 'string',
          'tags?': 'string[]',
          flowVersionId: 'string',
          'flowVersion?': type({ 'displayName?': 'string', '+': 'reject' }),
          'logsFileId?': 'string | null',
          status:
            "'FAILED' | 'QUOTA_EXCEEDED' | 'INTERNAL_ERROR' | 'PAUSED' | 'QUEUED' | 'RUNNING' | 'SUCCEEDED' | 'MEMORY_LIMIT_EXCEEDED' | 'TIMEOUT' | 'CANCELED' | 'LOG_SIZE_EXCEEDED'",
          'startTime?': 'string | null',
          'finishTime?': 'string | null',
          environment: "'PRODUCTION' | 'TESTING'",
          'failedStep?': type({ name: 'string', displayName: 'string', '+': 'reject' }),
          'stepNameToTest?': 'string',
          'archivedAt?': 'string | null',
          'stepsCount?': 'number',
          '+': 'reject',
        }),
      ).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FlowRunsCountByStatus = os
  .route({
    method: 'GET',
    path: '/v1/flow-runs/count-by-status',
    tags: ['flow-runs'],
    description: 'Count Flow Runs by Status',
    successDescription: 'Default Response',
  })
  .input(
    type({
      projectId: type('string').and(/^[0-9a-zA-Z]{21}$/),
      'createdAfter?': type('string'),
      'createdBefore?': type('string'),
    }),
  )
  .output(
    type({
      data: type(
        type({
          status:
            "'FAILED' | 'QUOTA_EXCEEDED' | 'INTERNAL_ERROR' | 'PAUSED' | 'QUEUED' | 'RUNNING' | 'SUCCEEDED' | 'MEMORY_LIMIT_EXCEEDED' | 'TIMEOUT' | 'CANCELED' | 'LOG_SIZE_EXCEEDED'",
          count: 'number',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FlowRunsId = os
  .route({
    method: 'GET',
    path: '/v1/flow-runs/{id}',
    tags: ['flow-runs'],
    description: 'Get Flow Run',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
  .output(FlowRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FlowRunsCancel = os
  .route({
    method: 'POST',
    path: '/v1/flow-runs/cancel',
    tags: ['flow-runs'],
    description: 'Cancel multiple paused/queued flow runs',
    successDescription: 'Default Response',
  })
  .input(
    type({
      projectId: type('string').and(/^[0-9a-zA-Z]{21}$/),
      'flowRunIds?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
      'excludeFlowRunIds?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
      'status?': type("'PAUSED' | 'QUEUED'").array(),
      'flowId?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppConnections = os
  .route({
    method: 'GET',
    path: '/v1/app-connections',
    tags: ['app-connections'],
    description: 'List app connections',
    successDescription: 'Default Response',
  })
  .input(
    type({
      'cursor?': type('string'),
      projectId: type('string'),
      'scope?': type("'PROJECT' | 'PLATFORM'"),
      'pieceName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'displayName?': type('string'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ACTIVE' | 'MISSING' | 'ERROR'").array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      data: type(AppConnectionSchema).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppConnections = os
  .route({
    method: 'POST',
    path: '/v1/app-connections',
    tags: ['app-connections'],
    description: 'Upsert an app connection based on the app name',
    successDescription: 'Default Response',
  })
  .input(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type({
                    externalId: 'string',
                    displayName: 'string',
                    pieceName: 'string',
                    projectId: 'string',
                    'metadata?': type({ '[string]': 'unknown' }),
                    'pieceVersion?': 'string',
                    type: "'SECRET_TEXT'",
                    value: type({
                      type: "'SECRET_TEXT'",
                      secret_text: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  }).describe('Secret Text'),
                ).or(
                  type({
                    externalId: 'string',
                    displayName: 'string',
                    pieceName: 'string',
                    projectId: 'string',
                    'metadata?': type({ '[string]': 'unknown' }),
                    'pieceVersion?': 'string',
                    type: "'OAUTH2'",
                    value: type({
                      client_id: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      code: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      'code_challenge?': 'string',
                      scope: 'string',
                      'authorization_method?': "'HEADER' | 'BODY'",
                      client_secret: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      'grant_type?': "'authorization_code' | 'client_credentials'",
                      'props?': type({ '[string]': 'unknown' }),
                      redirect_url: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      type: "'OAUTH2'",
                    }),
                  }).describe('OAuth2'),
                ),
              ).or(
                type({
                  externalId: 'string',
                  displayName: 'string',
                  pieceName: 'string',
                  projectId: 'string',
                  'metadata?': type({ '[string]': 'unknown' }),
                  'pieceVersion?': 'string',
                  type: "'CLOUD_OAUTH2'",
                  value: type({
                    client_id: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    code: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    'code_challenge?': 'string',
                    scope: 'string',
                    'authorization_method?': "'HEADER' | 'BODY'",
                    'props?': type({ '[string]': 'unknown' }),
                    type: "'CLOUD_OAUTH2'",
                  }),
                }).describe('Cloud OAuth2'),
              ),
            ).or(
              type({
                externalId: 'string',
                displayName: 'string',
                pieceName: 'string',
                projectId: 'string',
                'metadata?': type({ '[string]': 'unknown' }),
                'pieceVersion?': 'string',
                type: "'PLATFORM_OAUTH2'",
                value: type({
                  client_id: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  code: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  'code_challenge?': 'string',
                  scope: 'string',
                  'authorization_method?': "'HEADER' | 'BODY'",
                  'props?': type({ '[string]': 'unknown' }),
                  type: "'PLATFORM_OAUTH2'",
                  redirect_url: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }),
              }).describe('Platform OAuth2'),
            ),
          ).or(
            type({
              externalId: 'string',
              displayName: 'string',
              pieceName: 'string',
              projectId: 'string',
              'metadata?': type({ '[string]': 'unknown' }),
              'pieceVersion?': 'string',
              type: "'BASIC_AUTH'",
              value: type({
                username: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                password: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                type: "'BASIC_AUTH'",
              }),
            }).describe('Basic Auth'),
          ),
        ).or(
          type({
            externalId: 'string',
            displayName: 'string',
            pieceName: 'string',
            projectId: 'string',
            'metadata?': type({ '[string]': 'unknown' }),
            'pieceVersion?': 'string',
            type: "'CUSTOM_AUTH'",
            value: type({ type: "'CUSTOM_AUTH'", props: type({ '[string]': 'unknown' }) }),
          }).describe('Custom Auth'),
        ),
      ).or(
        type({
          externalId: 'string',
          displayName: 'string',
          pieceName: 'string',
          projectId: 'string',
          'metadata?': type({ '[string]': 'unknown' }),
          'pieceVersion?': 'string',
          type: "'NO_AUTH'",
          value: type({ type: "'NO_AUTH'" }),
        }).describe('No Auth'),
      ),
    ).or(
      type({
        externalId: 'string',
        displayName: 'string',
        pieceName: 'string',
        projectId: 'string',
        'metadata?': type({ '[string]': 'unknown' }),
        'pieceVersion?': 'string',
        type: "'PLACEHOLDER'",
      }).describe('Placeholder'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppConnectionsId = os
  .route({
    method: 'GET',
    path: '/v1/app-connections/{id}',
    tags: ['app-connections'],
    description: 'Get an app connection by id',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
  .output(AppConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppConnectionsId = os
  .route({
    method: 'POST',
    path: '/v1/app-connections/{id}',
    tags: ['app-connections'],
    description: 'Update an app connection value',
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string').and(/^[0-9a-zA-Z]{21}$/),
      displayName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'metadata?': type({ '[string]': 'unknown' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppConnectionsId = os
  .route({
    method: 'DELETE',
    path: '/v1/app-connections/{id}',
    tags: ['app-connections'],
    description: 'Delete an app connection',
    successStatus: 204,
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppConnectionsOwners = os
  .route({
    method: 'GET',
    path: '/v1/app-connections/owners',
    tags: ['app-connections'],
    description: 'List app connection owners',
    successDescription: 'Default Response',
  })
  .input(type({ projectId: type('string') }))
  .output(
    type({
      data: type(
        type({ firstName: 'string', lastName: 'string', email: 'string', '+': 'reject' }),
      ).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppConnectionsReplace = os
  .route({
    method: 'POST',
    path: '/v1/app-connections/replace',
    tags: ['app-connections'],
    description: 'Replace app connections',
    successStatus: 204,
    successDescription: 'Default Response',
  })
  .input(
    type({ sourceAppConnectionId: 'string', targetAppConnectionId: 'string', projectId: 'string' }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppConnectionsOauth2AuthorizationUrl = os
  .route({
    method: 'POST',
    path: '/v1/app-connections/oauth2/authorization-url',
    tags: ['app-connections'],
    description: 'Get OAuth2 authorization URL',
    successDescription: 'Default Response',
  })
  .input(
    type({
      pieceName: 'string',
      'pieceVersion?': 'string',
      'projectId?': 'string',
      clientId: 'string',
      redirectUrl: 'string',
      'props?': type({ '[string]': 'unknown' }),
    }),
  )
  .output(type({ authorizationUrl: 'string', 'codeVerifier?': 'string', '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Variables = os
  .route({
    method: 'GET',
    path: '/v1/variables',
    tags: ['variables'],
    description: 'List project variables',
    successDescription: 'Default Response',
  })
  .input(
    type({
      projectId: type('string'),
      'cursor?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'name?': type('string'),
    }),
  )
  .output(
    type({
      data: type(VariableSchema).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Variables = os
  .route({
    method: 'POST',
    path: '/v1/variables',
    tags: ['variables'],
    description:
      'Create a project variable. Fails if a variable with the same name already exists.',
    successStatus: 201,
    successDescription: 'Default Response',
  })
  .input(
    type({
      projectId: 'string',
      name: type('string')
        .and(/^[a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      value: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'metadata?': type({ '[string]': 'unknown' }),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1VariablesId = os
  .route({
    method: 'POST',
    path: '/v1/variables/{id}',
    tags: ['variables'],
    description: 'Update a project variable value or metadata. Name cannot be changed.',
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string').and(/^[0-9a-zA-Z]{21}$/),
      'value?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'metadata?': type({ '[string]': 'unknown' }),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1VariablesId = os
  .route({
    method: 'DELETE',
    path: '/v1/variables/{id}',
    tags: ['variables'],
    description: 'Delete a project variable',
    successStatus: 204,
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PlatformsId = os
  .route({
    method: 'GET',
    path: '/v1/platforms/{id}',
    tags: ['platforms'],
    description: 'Get a platform by id',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
  .output(
    type({
      'federatedAuthProviders?': type(
        type({ 'saml?': type(type({ '+': 'reject' })).or('null'), '+': 'reject' }),
      ).or('null'),
      plan: type({
        'plan?': 'string | null',
        includedAiCredits: 'number',
        'lastFreeAiCreditsRenewalDate?': 'string | null',
        tablesEnabled: 'boolean',
        eventStreamingEnabled: 'boolean',
        aiCreditsAutoTopUpState: "'enabled' | 'disabled'",
        'aiCreditsAutoTopUpThreshold?': 'number | null',
        'aiCreditsAutoTopUpCreditsToAdd?': 'number | null',
        'maxAutoTopUpCreditsMonthly?': 'number | null',
        environmentsEnabled: 'boolean',
        analyticsEnabled: 'boolean',
        showPoweredBy: 'boolean',
        auditLogEnabled: 'boolean',
        embeddingEnabled: 'boolean',
        agentsEnabled: 'boolean',
        aiProvidersEnabled: 'boolean',
        chatEnabled: 'boolean',
        managePiecesEnabled: 'boolean',
        manageTemplatesEnabled: 'boolean',
        customAppearanceEnabled: 'boolean',
        teamProjectsLimit: "'NONE' | 'ONE' | 'UNLIMITED'",
        projectRolesEnabled: 'boolean',
        globalConnectionsEnabled: 'boolean',
        customRolesEnabled: 'boolean',
        apiKeysEnabled: 'boolean',
        ssoEnabled: 'boolean',
        secretManagersEnabled: 'boolean',
        scimEnabled: 'boolean',
        'licenseKey?': 'string | null',
        'licenseExpiresAt?': 'string | null',
        'stripeCustomerId?': 'string | null',
        'stripeSubscriptionId?': 'string | null',
        'stripeSubscriptionStatus?': 'string | null',
        'stripeSubscriptionStartDate?': 'number | null',
        'stripeSubscriptionEndDate?': 'number | null',
        'stripeSubscriptionCancelDate?': 'number | null',
        'projectsLimit?': 'number | null',
        'activeFlowsLimit?': 'number | null',
        'dedicatedWorkers?': type(type({ trustedEnvironment: 'boolean', '+': 'reject' })).or(
          'null',
        ),
        canary: 'boolean',
        customDomainsEnabled: 'boolean',
        'workerGroupId?': 'string | null',
        '+': 'reject',
      }),
      'usage?': type({
        totalAiCreditsUsed: 'number',
        totalAiCreditsUsedThisMonth: 'number',
        aiCreditsRemaining: 'number',
        aiCreditsLimit: 'number',
        activeFlows: 'number',
        '+': 'reject',
      }),
      id: 'string',
      created: 'string',
      updated: 'string',
      ownerId: type('string').and(/^[0-9a-zA-Z]{21}$/),
      name: 'string',
      primaryColor: 'string',
      logoIconUrl: 'string',
      fullLogoUrl: 'string',
      favIconUrl: 'string',
      filteredPieceNames: 'string[]',
      filteredPieceBehavior: "'ALLOWED' | 'BLOCKED'",
      cloudAuthEnabled: 'boolean',
      googleAuthEnabled: 'boolean',
      enforceAllowedAuthDomains: 'boolean',
      allowedAuthDomains: 'string[]',
      allowedEmbedOrigins: 'string[]',
      'ssoDomain?': 'string | null',
      'ssoDomainVerification?': type(
        type({
          status: "'PENDING_VERIFICATION' | 'VERIFIED'",
          record: type({ type: "'TXT'", name: 'string', value: 'string', '+': 'reject' }),
          createdAt: 'string',
          '+': 'reject',
        }),
      ).or('null'),
      emailAuthEnabled: 'boolean',
      pinnedPieces: 'string[]',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectIdMcpServer = os
  .route({
    method: 'GET',
    path: '/v1/projects/{projectId}/mcp-server',
    tags: ['mcp'],
    description: 'Get an MCP server by ID',
    successDescription: 'Default Response',
  })
  .input(type({ projectId: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectIdMcpServer = os
  .route({
    method: 'POST',
    path: '/v1/projects/{projectId}/mcp-server',
    tags: ['mcp'],
    description: 'Update the project MCP server configuration',
    successDescription: 'Default Response',
  })
  .input(
    type({
      projectId: type('string').and(/^[0-9a-zA-Z]{21}$/),
      'disabledTools?': type('string[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectIdMcpServerRotate = os
  .route({
    method: 'POST',
    path: '/v1/projects/{projectId}/mcp-server/rotate',
    tags: ['mcp'],
    description: 'Rotate the MCP server token',
    successDescription: 'Default Response',
  })
  .input(type({ projectId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1McpServer = os
  .route({
    method: 'GET',
    path: '/v1/mcp-server',
    tags: ['mcp'],
    description: 'Get the platform MCP server configuration',
    successDescription: 'Default Response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1McpServer = os
  .route({
    method: 'POST',
    path: '/v1/mcp-server',
    tags: ['mcp'],
    description: 'Update the platform MCP server configuration',
    successDescription: 'Default Response',
  })
  .input(type({ 'disabledTools?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1McpServerRotate = os
  .route({
    method: 'POST',
    path: '/v1/mcp-server/rotate',
    tags: ['mcp'],
    description: 'Rotate the platform MCP server token',
    successDescription: 'Default Response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1McpOauthApprove = os
  .route({
    method: 'POST',
    path: '/v1/mcp-oauth/approve',
    tags: ['mcp-oauth'],
    successDescription: 'Default Response',
  })
  .input(type({ authRequestId: 'string', 'projectId?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectIdAgentToolsMcpValidate = os
  .route({
    method: 'POST',
    path: '/v1/projects/{projectId}/agent-tools/mcp/validate',
    tags: ['agent'],
    description:
      'Probe an external MCP server configured as an agent tool and return its tool names. The outbound call is routed through the SSRF-filtered safeHttp axios; all failure modes collapse to a single generic error so the response cannot be used for port or network reconnaissance.',
    successDescription: 'Default Response',
  })
  .input(
    type({
      projectId: type('string').and(/^[0-9a-zA-Z]{21}$/),
      type: type("'MCP'"),
      toolName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      serverUrl: type('string.url'),
      protocol: type("'sse' | 'streamable-http' | 'http'"),
      auth: type(
        type(
          type(type({ type: "'none'" })).or(
            type({ type: "'access_token'", accessToken: 'string' }),
          ),
        ).or(type({ type: "'api_key'", apiKey: 'string', apiKeyHeader: 'string' })),
      ).or(type({ type: "'headers'", headers: type({ '[string]': 'string' }) })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Users = os
  .route({
    method: 'GET',
    path: '/v1/users',
    tags: ['users'],
    description: 'List users',
    successDescription: 'Default Response',
  })
  .input(
    type({
      'cursor?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'externalId?': type('string'),
    }),
  )
  .output(
    type({
      data: type(UserSchema).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersId = os
  .route({
    method: 'GET',
    path: '/v1/users/{id}',
    tags: ['users'],
    description: 'Get a user by id',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
  .output(
    type({
      id: 'string',
      email: 'string',
      firstName: 'string',
      status: "'ACTIVE' | 'INACTIVE'",
      'externalId?': 'string | null',
      'platformId?': 'string | null',
      platformRole: "'ADMIN' | 'MEMBER' | 'OPERATOR'",
      lastName: 'string',
      created: 'string',
      updated: 'string',
      'lastActiveDate?': 'string | null',
      'imageUrl?': 'string | null',
      badges: type(type({ name: 'string', created: 'string', '+': 'reject' })).array(),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UsersId = os
  .route({
    method: 'POST',
    path: '/v1/users/{id}',
    tags: ['users'],
    description: 'Update user',
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string').and(/^[0-9a-zA-Z]{21}$/),
      'status?': type("'ACTIVE' | 'INACTIVE'"),
      'platformRole?': type("'ADMIN' | 'MEMBER' | 'OPERATOR'"),
      'externalId?': type('string'),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1UsersId = os
  .route({
    method: 'DELETE',
    path: '/v1/users/{id}',
    tags: ['users'],
    description: 'Delete user',
    successStatus: 204,
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UserInvitations = os
  .route({
    method: 'GET',
    path: '/v1/user-invitations',
    tags: ['user-invitations'],
    successDescription: 'Default Response',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': type('string'),
      type: type("'PLATFORM' | 'PROJECT'"),
      'projectId?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'status?': type("'PENDING' | 'ACCEPTED'"),
    }),
  )
  .output(
    type({
      data: type(UserInvitationSchema).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UserInvitations = os
  .route({
    method: 'POST',
    path: '/v1/user-invitations',
    tags: ['user-invitations'],
    description:
      'Send a user invitation to a user. If the user already has an invitation, the invitation will be updated.',
    successStatus: 201,
    successDescription: 'Default Response',
  })
  .input(
    type(
      type({ type: "'PROJECT'", email: 'string', projectId: 'string', projectRole: 'string' }),
    ).or(
      type({
        type: "'PLATFORM'",
        email: 'string',
        platformRole: "'ADMIN' | 'MEMBER' | 'OPERATOR'",
      }),
    ),
  )
  .output(
    type({
      id: 'string',
      created: 'string',
      updated: 'string',
      email: 'string',
      status: "'PENDING' | 'ACCEPTED'",
      type: "'PLATFORM' | 'PROJECT'",
      platformId: 'string',
      'platformRole?': "'ADMIN' | 'MEMBER' | 'OPERATOR' | null",
      'projectId?': 'string | null',
      'projectRoleId?': 'string | null',
      'projectRole?': type(
        type({
          id: 'string',
          created: 'string',
          updated: 'string',
          name: 'string',
          permissions: 'string[]',
          'platformId?': 'string | null',
          type: 'string',
          'userCount?': 'number',
          '+': 'reject',
        }),
      ).or('null'),
      'link?': 'string',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1UserInvitationsId = os
  .route({
    method: 'DELETE',
    path: '/v1/user-invitations/{id}',
    tags: ['user-invitations'],
    successStatus: 204,
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkerMachinesQueueMetrics = os
  .route({
    method: 'GET',
    path: '/v1/worker-machines/queue-metrics',
    tags: ['worker-machines'],
    successDescription: 'Default Response',
  })
  .output(
    type({
      queues: type(
        type({ name: 'string', waiting: 'number', active: 'number', '+': 'reject' }),
      ).array(),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TablesId = os
  .route({
    method: 'GET',
    path: '/v1/tables/{id}',
    tags: ['tables'],
    description: 'Get a table by id',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
  .output(
    type({
      id: 'string',
      created: 'string',
      updated: 'string',
      name: 'string',
      'folderId?': 'string | null',
      projectId: 'string',
      externalId: 'string',
      'status?': "'ENABLED' | 'DISABLED' | null",
      'trigger?': "'ON_NEW_RECORD' | 'ON_UPDATE_RECORD' | null",
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TablesId = os
  .route({
    method: 'POST',
    path: '/v1/tables/{id}',
    tags: ['tables'],
    description: 'Update a table',
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string'),
      'name?': type('string'),
      'trigger?': type("'ON_NEW_RECORD' | 'ON_UPDATE_RECORD'"),
      'status?': type("'ENABLED' | 'DISABLED'"),
      'folderId?': type('string | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TablesId = os
  .route({
    method: 'DELETE',
    path: '/v1/tables/{id}',
    tags: ['tables'],
    description: 'Delete a table',
    successStatus: 204,
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Tables = os
  .route({
    method: 'GET',
    path: '/v1/tables',
    tags: ['tables'],
    description: 'List tables',
    successDescription: 'Default Response',
  })
  .input(
    type({
      projectId: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': type('string'),
      'name?': type('string'),
      'externalIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'folderId?': type('string'),
    }),
  )
  .output(
    type({
      data: type(
        type({
          id: 'string',
          created: 'string',
          updated: 'string',
          name: 'string',
          'folderId?': 'string | null',
          projectId: 'string',
          externalId: 'string',
          'status?': "'ENABLED' | 'DISABLED' | null",
          'trigger?': "'ON_NEW_RECORD' | 'ON_UPDATE_RECORD' | null",
          '+': 'reject',
        }),
      ).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TablesIdTemplate = os
  .route({
    method: 'GET',
    path: '/v1/tables/{id}/template',
    tags: ['tables'],
    description: 'Export table as template',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
  .output(
    type({
      name: 'string',
      type: "'OFFICIAL' | 'SHARED' | 'CUSTOM'",
      summary: 'string',
      description: 'string',
      tags: type(
        type({
          title: 'string',
          color: type('string').and(/^#[0-9A-Fa-f]{6}$/),
          'icon?': 'string',
          '+': 'reject',
        }),
      ).array(),
      'blogUrl?': 'string | null',
      'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
      author: 'string',
      categories: 'string[]',
      pieces: 'string[]',
      'flows?': type(
        type({
          displayName: 'string',
          trigger: type(
            type({
              name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: 'boolean',
              displayName: 'string',
              'nextAction?': 'unknown',
              lastUpdatedDate: 'string',
              type: "'PIECE_TRIGGER'",
              settings: type({
                'sampleData?': type({
                  'sampleDataFileId?': 'string',
                  'sampleDataInputFileId?': 'string',
                  'lastTestDate?': 'string',
                  '+': 'reject',
                }),
                propertySettings: type({
                  '[string]': type({
                    type: "'MANUAL' | 'DYNAMIC'",
                    'schema?': 'unknown',
                    '+': 'reject',
                  }),
                }),
                'customLogoUrl?': 'string',
                pieceName: 'string',
                pieceVersion: type('string').and(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                'triggerName?': 'string',
                input: type({ '[string]': 'unknown' }),
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).or(
            type({
              name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: 'boolean',
              displayName: 'string',
              'nextAction?': 'unknown',
              lastUpdatedDate: 'string',
              type: "'EMPTY'",
              settings: 'unknown',
              '+': 'reject',
            }),
          ),
          valid: 'boolean',
          'schemaVersion?': 'string | null',
          'description?': 'string',
          'notes?': type(
            type({
              id: 'string',
              content: 'string',
              'ownerId?': 'string | null',
              color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
              position: type({ x: 'number', y: 'number', '+': 'reject' }),
              size: type({ width: 'number', height: 'number', '+': 'reject' }),
              createdAt: 'string',
              updatedAt: 'string',
              '+': 'reject',
            }),
          ).array(),
          '+': 'reject',
        }),
      ).array(),
      'tables?': type(
        type({
          name: 'string',
          externalId: 'string',
          fields: type(
            type({
              name: 'string',
              type: 'string',
              'data?': type(
                type({
                  options: type(type({ value: 'string', '+': 'reject' })).array(),
                  '+': 'reject',
                }),
              ).or('null'),
              externalId: 'string',
              '+': 'reject',
            }),
          ).array(),
          'status?': 'string | null',
          'trigger?': 'string | null',
          'data?': type(
            type({
              type: "'CSV'",
              rows: type(
                type(type({ fieldId: 'string', value: 'string', '+': 'reject' })).array(),
              ).array(),
              '+': 'reject',
            }),
          ).or('null'),
          '+': 'reject',
        }),
      ).array(),
      status: "'PUBLISHED' | 'ARCHIVED'",
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TablesCount = os
  .route({
    method: 'GET',
    path: '/v1/tables/count',
    tags: ['tables'],
    description: 'Count tables',
    successDescription: 'Default Response',
  })
  .input(type({ projectId: type('string'), 'folderId?': type('string') }))
  .output(type('number'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TablesIdExport = os
  .route({
    method: 'GET',
    path: '/v1/tables/{id}/export',
    tags: ['tables'],
    description: 'Export a table',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      fields: type(type({ id: 'string', name: 'string', '+': 'reject' })).array(),
      rows: type(type({ '[string]': 'string' })).array(),
      name: 'string',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TablesIdWebhooks = os
  .route({
    method: 'POST',
    path: '/v1/tables/{id}/webhooks',
    tags: ['tables'],
    description: 'Create a table webhook',
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string'),
      events: type("'RECORD_CREATED' | 'RECORD_UPDATED' | 'RECORD_DELETED'").array(),
      webhookUrl: type('string'),
      flowId: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TablesIdWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/v1/tables/{id}/webhooks/{webhookId}',
    tags: ['tables'],
    description: 'Delete a table webhook',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string'), webhookId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TablesIdClear = os
  .route({
    method: 'POST',
    path: '/v1/tables/{id}/clear',
    tags: ['tables'],
    description: 'Clear all records from a table',
    successStatus: 204,
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RecordsId = os
  .route({
    method: 'POST',
    path: '/v1/records/{id}',
    tags: ['records'],
    description: 'Update a record',
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string'),
      'cells?': type(type({ fieldId: 'string', value: 'string | null' })).array(),
      tableId: type('string'),
      'agentUpdate?': type('boolean'),
    }),
  )
  .output(
    type({
      id: 'string',
      created: 'string',
      updated: 'string',
      tableId: 'string',
      projectId: 'string',
      cells: type({
        '[string]': type({
          updated: 'string',
          created: 'string',
          value: 'unknown',
          fieldName: 'string',
          '+': 'reject',
        }),
      }),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Records = os
  .route({
    method: 'GET',
    path: '/v1/records',
    tags: ['records'],
    description: 'List records',
    successDescription: 'Default Response',
  })
  .input(
    type({
      tableId: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': type('string'),
      'filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(type({ fieldId: 'string', operator: "'eq'", value: 'string' })).or(
                          type({ fieldId: 'string', operator: "'neq'", value: 'string' }),
                        ),
                      ).or(type({ fieldId: 'string', operator: "'gt'", value: 'string' })),
                    ).or(type({ fieldId: 'string', operator: "'gte'", value: 'string' })),
                  ).or(type({ fieldId: 'string', operator: "'lt'", value: 'string' })),
                ).or(type({ fieldId: 'string', operator: "'lte'", value: 'string' })),
              ).or(type({ fieldId: 'string', operator: "'co'", value: 'string' })),
            ).or(type({ fieldId: 'string', operator: "'exists'" })),
          ).or(type({ fieldId: 'string', operator: "'not_exists'" })),
        ).array(),
      ),
    }),
  )
  .output(
    type({
      data: type(
        type({
          id: 'string',
          created: 'string',
          updated: 'string',
          tableId: 'string',
          projectId: 'string',
          cells: type({
            '[string]': type({
              updated: 'string',
              created: 'string',
              value: 'unknown',
              fieldName: 'string',
              '+': 'reject',
            }),
          }),
          '+': 'reject',
        }),
      ).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Records = os
  .route({
    method: 'DELETE',
    path: '/v1/records',
    tags: ['records'],
    description: 'Delete records',
    successDescription: 'Default Response',
  })
  .input(type({ tableId: 'string', ids: 'string[]' }))
  .output(
    type(
      type({
        id: 'string',
        created: 'string',
        updated: 'string',
        tableId: 'string',
        projectId: 'string',
        cells: type({
          '[string]': type({
            updated: 'string',
            created: 'string',
            value: 'unknown',
            fieldName: 'string',
            '+': 'reject',
          }),
        }),
        '+': 'reject',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1KnowledgeBaseFiles = os
  .route({
    method: 'GET',
    path: '/v1/knowledge-base/files',
    tags: ['knowledge-base'],
    description: 'List knowledge base files for the project',
    successDescription: 'Default Response',
  })
  .input(type({ projectId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1KnowledgeBaseFiles = os
  .route({
    method: 'POST',
    path: '/v1/knowledge-base/files',
    tags: ['knowledge-base'],
    description: 'Register a file for knowledge base ingestion',
    successStatus: 201,
    successDescription: 'Default Response',
  })
  .input(type({ fileId: 'string', displayName: 'string' }))
  .output(type({ id: 'string', '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1KnowledgeBaseFilesUpload = os
  .route({
    method: 'POST',
    path: '/v1/knowledge-base/files/upload',
    tags: ['knowledge-base'],
    description: 'Upload a file and create a knowledge base file record',
    successDescription: 'Default Response',
  })
  .input(type({ projectId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1KnowledgeBaseFilesId = os
  .route({
    method: 'DELETE',
    path: '/v1/knowledge-base/files/{id}',
    tags: ['knowledge-base'],
    description: 'Delete a knowledge base file and all its chunks',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string'), projectId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1KnowledgeBaseFilesIdChunksCount = os
  .route({
    method: 'GET',
    path: '/v1/knowledge-base/files/{id}/chunks/count',
    tags: ['knowledge-base'],
    description: 'Get the number of chunks for a knowledge base file',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1KnowledgeBaseFilesIdExtractChunks = os
  .route({
    method: 'POST',
    path: '/v1/knowledge-base/files/{id}/extract-chunks',
    tags: ['knowledge-base'],
    description: 'Extract text chunks from a knowledge base file',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1KnowledgeBaseFilesIdStoreChunks = os
  .route({
    method: 'POST',
    path: '/v1/knowledge-base/files/{id}/store-chunks',
    tags: ['knowledge-base'],
    description:
      'Store or update chunks for a knowledge base file. Provide id to update existing chunks, or content to create new ones.',
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string'),
      chunks: type(
        type({
          'id?': 'string',
          'content?': 'string',
          'embedding?': type('number[]').and(type('unknown[] == 768')),
          'chunkIndex?': 'number',
          'metadata?': type({ '[string]': 'unknown' }),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1KnowledgeBaseFilesIdChunks = os
  .route({
    method: 'GET',
    path: '/v1/knowledge-base/files/{id}/chunks',
    tags: ['knowledge-base'],
    description: 'List chunks for a knowledge base file, optionally filtered by embedding status',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string'), 'embedded?': type("'true' | 'false'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1KnowledgeBaseFilesSearch = os
  .route({
    method: 'POST',
    path: '/v1/knowledge-base/files/search',
    tags: ['knowledge-base'],
    description: 'Search knowledge base using vector similarity',
    successDescription: 'Default Response',
  })
  .input(
    type({
      knowledgeBaseFileIds: 'string[]',
      queryEmbedding: type('number[]').and(type('unknown[] == 768')),
      'limit?': 'number.integer >= 1 & number.integer <= 100',
      'similarityThreshold?': 'number >= 0 & number <= 1',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TemplatesId = os
  .route({
    method: 'GET',
    path: '/v1/templates/{id}',
    tags: ['templates'],
    description: 'Get a template.',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TemplatesId = os
  .route({
    method: 'POST',
    path: '/v1/templates/{id}',
    tags: ['templates'],
    description: 'Update a template.',
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string'),
      'name?': type('string'),
      'summary?': type('string'),
      'description?': type('string'),
      'tags?': type(
        type({
          title: 'string',
          color: type('string').and(/^#[0-9A-Fa-f]{6}$/),
          'icon?': 'string',
        }),
      ).array(),
      'blogUrl?': type('string'),
      'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
      'status?': type("'PUBLISHED' | 'ARCHIVED'"),
      'categories?': type('string[]'),
      'flows?': type(
        type({
          displayName: 'string',
          trigger: type(
            type({
              name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: 'boolean',
              displayName: 'string',
              'nextAction?': 'unknown',
              lastUpdatedDate: 'string',
              type: "'PIECE_TRIGGER'",
              settings: type({
                'sampleData?': type({
                  'sampleDataFileId?': 'string',
                  'sampleDataInputFileId?': 'string',
                  'lastTestDate?': 'string',
                }),
                propertySettings: type({
                  '[string]': type({ type: "'MANUAL' | 'DYNAMIC'", 'schema?': 'unknown' }),
                }),
                'customLogoUrl?': 'string',
                pieceName: 'string',
                pieceVersion: type('string').and(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                'triggerName?': 'string',
                input: type({ '[string]': 'unknown' }),
              }),
            }),
          ).or(
            type({
              name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: 'boolean',
              displayName: 'string',
              'nextAction?': 'unknown',
              lastUpdatedDate: 'string',
              type: "'EMPTY'",
              settings: 'unknown',
            }),
          ),
          valid: 'boolean',
          'schemaVersion?': 'string | null',
          'description?': 'string',
          'notes?': type(
            type({
              id: 'string',
              content: 'string',
              'ownerId?': 'string | null',
              color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
              position: type({ x: 'number', y: 'number' }),
              size: type({ width: 'number', height: 'number' }),
              createdAt: 'string',
              updatedAt: 'string',
            }),
          ).array(),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TemplatesId = os
  .route({
    method: 'DELETE',
    path: '/v1/templates/{id}',
    tags: ['templates'],
    description: 'Delete a template.',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TemplatesCategories = os
  .route({
    method: 'GET',
    path: '/v1/templates/categories',
    tags: ['templates'],
    description: 'Get categories of templates.',
    successDescription: 'Default Response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Templates = os
  .route({
    method: 'GET',
    path: '/v1/templates',
    tags: ['templates'],
    description: 'List templates.',
    successDescription: 'Default Response',
  })
  .input(
    type({
      'type?': type("'OFFICIAL' | 'SHARED' | 'CUSTOM'"),
      'pieces?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': type('string'),
      'category?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Templates = os
  .route({
    method: 'POST',
    path: '/v1/templates',
    tags: ['templates'],
    description: 'Create a template.',
    successDescription: 'Default Response',
  })
  .input(
    type({
      name: 'string',
      summary: 'string',
      description: 'string',
      'tags?': type(
        type({
          title: 'string',
          color: type('string').and(/^#[0-9A-Fa-f]{6}$/),
          'icon?': 'string',
        }),
      ).array(),
      'blogUrl?': 'string',
      'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
      author: 'string',
      categories: 'string[]',
      type: "'OFFICIAL' | 'SHARED' | 'CUSTOM'",
      'flows?': type(
        type({
          displayName: 'string',
          trigger: type(
            type({
              name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: 'boolean',
              displayName: 'string',
              'nextAction?': 'unknown',
              lastUpdatedDate: 'string',
              type: "'PIECE_TRIGGER'",
              settings: type({
                'sampleData?': type({
                  'sampleDataFileId?': 'string',
                  'sampleDataInputFileId?': 'string',
                  'lastTestDate?': 'string',
                }),
                propertySettings: type({
                  '[string]': type({ type: "'MANUAL' | 'DYNAMIC'", 'schema?': 'unknown' }),
                }),
                'customLogoUrl?': 'string',
                pieceName: 'string',
                pieceVersion: type('string').and(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                'triggerName?': 'string',
                input: type({ '[string]': 'unknown' }),
              }),
            }),
          ).or(
            type({
              name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: 'boolean',
              displayName: 'string',
              'nextAction?': 'unknown',
              lastUpdatedDate: 'string',
              type: "'EMPTY'",
              settings: 'unknown',
            }),
          ),
          valid: 'boolean',
          'schemaVersion?': 'string | null',
          'description?': 'string',
          'notes?': type(
            type({
              id: 'string',
              content: 'string',
              'ownerId?': 'string | null',
              color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
              position: type({ x: 'number', y: 'number' }),
              size: type({ width: 'number', height: 'number' }),
              createdAt: 'string',
              updatedAt: 'string',
            }),
          ).array(),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Projects = os
  .route({
    method: 'GET',
    path: '/v1/projects',
    tags: ['projects'],
    successDescription: 'Default Response',
  })
  .input(
    type({
      'externalId?': type('string'),
      'externalUserId?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': type('string'),
      'displayName?': type('string'),
      'types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'TEAM' | 'PERSONAL'").array(),
      ),
    }),
  )
  .output(
    type({
      data: type(ProjectSchema).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Projects = os
  .route({
    method: 'POST',
    path: '/v1/projects',
    tags: ['projects'],
    successStatus: 201,
    successDescription: 'Default Response',
  })
  .input(
    type({
      displayName: type('string').and(/^[^.\/]+$/),
      'externalId?': 'string | null',
      'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
      'maxConcurrentJobs?': 'number | null',
      'globalConnectionExternalIds?': 'string[]',
      'alertReceiverEmail?': type(
        type('string.email').and(
          /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
        ),
      ).or('null'),
    }),
  )
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsId = os
  .route({
    method: 'POST',
    path: '/v1/projects/{id}',
    tags: ['projects'],
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string'),
      'releasesEnabled?': type('boolean'),
      'displayName?': type('string').and(/^[^.\/]+$/),
      'externalId?': type('string'),
      'metadata?': type({ '[string]': 'unknown' }),
      'icon?': type({
        color:
          "'RED' | 'BLUE' | 'YELLOW' | 'PURPLE' | 'GREEN' | 'PINK' | 'VIOLET' | 'ORANGE' | 'DARK_GREEN' | 'CYAN' | 'LAVENDER' | 'DEEP_ORANGE'",
      }),
      'plan?': type({ 'pieces?': 'string[]', 'piecesFilterType?': "'NONE' | 'ALLOWED'" }),
      'globalConnectionExternalIds?': type('string[]'),
      'maxConcurrentJobs?': type('number.integer > 0 & number.integer <= 9007199254740991 | null'),
    }),
  )
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsId = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{id}',
    tags: ['projects'],
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectMembers = os
  .route({
    method: 'GET',
    path: '/v1/project-members',
    tags: ['project-members'],
    successDescription: 'Default Response',
  })
  .input(
    type({
      projectId: type('string'),
      'projectRoleId?': type('string'),
      'cursor?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      data: type(
        type({
          id: 'string',
          created: 'string',
          updated: 'string',
          platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
          userId: type('string').and(/^[0-9a-zA-Z]{21}$/),
          projectId: 'string',
          projectRoleId: type('string').and(/^[0-9a-zA-Z]{21}$/),
          user: UserSchema,
          projectRole: type({
            id: 'string',
            created: 'string',
            updated: 'string',
            name: 'string',
            permissions: 'string[]',
            'platformId?': 'string | null',
            type: 'string',
            'userCount?': 'number',
            '+': 'reject',
          }),
          project: type({ id: 'string', displayName: 'string', '+': 'reject' }),
          '+': 'reject',
        }),
      ).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectMembersId = os
  .route({
    method: 'DELETE',
    path: '/v1/project-members/{id}',
    tags: ['project-members'],
    successStatus: 204,
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Pieces = os
  .route({
    method: 'POST',
    path: '/v1/pieces',
    tags: ['pieces'],
    summary: 'Add a piece to a platform',
    description: 'Add a piece to a platform',
    successStatus: 201,
    successDescription: 'Default Response',
  })
  .input(
    type(
      type({
        packageType: "'ARCHIVE'",
        scope: "'PLATFORM'",
        pieceName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        pieceVersion: type('string').and(/^[0-9]+\.[0-9]+\.[0-9]+$/),
        pieceArchive: type({
          filename: 'string',
          data: 'unknown',
          type: "'file'",
          'mimetype?': 'string',
        }),
      }).describe('Private Piece'),
    ).or(
      type({
        packageType: "'REGISTRY'",
        scope: "'PLATFORM'",
        pieceName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        pieceVersion: type('string').and(/^[0-9]+\.[0-9]+\.[0-9]+$/),
      }).describe('NPM Piece'),
    ),
  )
  .output(type({ '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GitRepos = os
  .route({
    method: 'POST',
    path: '/v1/git-repos',
    tags: ['git-repos'],
    description: 'Upsert a git repository information for a project.',
    successStatus: 201,
    successDescription: 'Default Response',
  })
  .input(
    type({
      projectId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      remoteUrl: type('string').and(/^git@[A-Za-z0-9.-]+:[A-Za-z0-9._\/-]+(\.git)?$/),
      branch: type('string').and(/^(?!-)[A-Za-z0-9._\/-]{1,255}$/),
      branchType: "'PRODUCTION' | 'DEVELOPMENT'",
      sshPrivateKey: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      slug: type('string').and(/^(?!\.{1,2}$)[A-Za-z0-9._-]{1,128}$/),
    }),
  )
  .output(GitRepoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EventDestinations = os
  .route({
    method: 'GET',
    path: '/v1/event-destinations',
    tags: ['event-destinations'],
    description: 'List event destinations',
    successDescription: 'Default Response',
  })
  .input(
    type({
      'cursor?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      data: type(
        type(
          type({
            id: 'string',
            created: 'string',
            updated: 'string',
            platformId: 'string',
            events: type(
              type.enumerated(
                'flow.created',
                'flow.deleted',
                'flow.updated',
                'flow.published',
                'flow.activated',
                'flow.deactivated',
                'flow.run.resumed',
                'flow.run.started',
                'flow.run.finished',
                'flow.run.retried',
                'folder.created',
                'folder.updated',
                'folder.deleted',
                'connection.upserted',
                'connection.deleted',
                'user.signed.up',
                'user.signed.in',
                'user.password.reset',
                'user.email.verified',
                'signing.key.created',
                'project.role.created',
                'project.role.deleted',
                'project.role.updated',
                'project.release.created',
              ),
            ).array(),
            url: 'string.url',
            scope: "'PLATFORM'",
            '+': 'reject',
          }),
        ).or(
          type({
            id: 'string',
            created: 'string',
            updated: 'string',
            platformId: 'string',
            events: type(
              type.enumerated(
                'flow.created',
                'flow.deleted',
                'flow.updated',
                'flow.published',
                'flow.activated',
                'flow.deactivated',
                'flow.run.resumed',
                'flow.run.started',
                'flow.run.finished',
                'flow.run.retried',
                'folder.created',
                'folder.updated',
                'folder.deleted',
                'connection.upserted',
                'connection.deleted',
                'user.signed.up',
                'user.signed.in',
                'user.password.reset',
                'user.email.verified',
                'signing.key.created',
                'project.role.created',
                'project.role.deleted',
                'project.role.updated',
                'project.release.created',
              ),
            ).array(),
            url: 'string.url',
            scope: "'PROJECT'",
            projectId: 'string',
            '+': 'reject',
          }),
        ),
      ).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectRolesIdProjectMembers = os
  .route({
    method: 'GET',
    path: '/v1/project-roles/{id}/project-members',
    tags: ['project-members'],
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string').and(/^[0-9a-zA-Z]{21}$/),
      'cursor?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      data: type(
        type({
          id: 'string',
          created: 'string',
          updated: 'string',
          platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
          userId: type('string').and(/^[0-9a-zA-Z]{21}$/),
          projectId: 'string',
          projectRoleId: type('string').and(/^[0-9a-zA-Z]{21}$/),
          user: UserSchema,
          projectRole: type({
            id: 'string',
            created: 'string',
            updated: 'string',
            name: 'string',
            permissions: 'string[]',
            'platformId?': 'string | null',
            type: 'string',
            'userCount?': 'number',
            '+': 'reject',
          }),
          project: type({ id: 'string', displayName: 'string', '+': 'reject' }),
          '+': 'reject',
        }),
      ).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectReleases = os
  .route({
    method: 'POST',
    path: '/v1/project-releases',
    tags: ['project-releases'],
    successStatus: 201,
    successDescription: 'Default Response',
  })
  .input(
    type(
      type(
        type({
          type: "'ROLLBACK'",
          name: 'string',
          'description?': 'string | null',
          'selectedFlowsIds?': 'string[] | null',
          projectId: 'string',
          projectReleaseId: 'string',
        }),
      ).or(
        type({
          type: "'PROJECT'",
          name: 'string',
          'description?': 'string | null',
          'selectedFlowsIds?': 'string[] | null',
          projectId: 'string',
          targetProjectId: 'string',
        }),
      ),
    ).or(
      type({
        type: "'GIT'",
        name: 'string',
        'description?': 'string | null',
        'selectedFlowsIds?': 'string[] | null',
        projectId: 'string',
      }),
    ),
  )
  .output(ProjectReleaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GlobalConnections = os
  .route({
    method: 'GET',
    path: '/v1/global-connections',
    tags: ['global-connections'],
    successDescription: 'Default Response',
  })
  .input(
    type({
      'cursor?': type('string'),
      'scope?': type("'PROJECT' | 'PLATFORM'"),
      'pieceName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'displayName?': type('string'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ACTIVE' | 'MISSING' | 'ERROR'").array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      data: type(AppConnectionSchema).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GlobalConnections = os
  .route({
    method: 'POST',
    path: '/v1/global-connections',
    tags: ['global-connections'],
    successStatus: 201,
    successDescription: 'Default Response',
  })
  .input(
    type(
      type(
        type(
          type(
            type(
              type(
                type({
                  displayName: 'string',
                  pieceName: 'string',
                  'metadata?': type({ '[string]': 'unknown' }),
                  'pieceVersion?': 'string',
                  type: "'SECRET_TEXT'",
                  value: type({
                    type: "'SECRET_TEXT'",
                    secret_text: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                  }),
                  scope: "'PLATFORM'",
                  projectIds: 'string[]',
                  'externalId?': 'string',
                  'preSelectForNewProjects?': 'boolean',
                }),
              ).or(
                type({
                  displayName: 'string',
                  pieceName: 'string',
                  'metadata?': type({ '[string]': 'unknown' }),
                  'pieceVersion?': 'string',
                  type: "'OAUTH2'",
                  value: type({
                    client_id: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    code: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    'code_challenge?': 'string',
                    scope: 'string',
                    'authorization_method?': "'HEADER' | 'BODY'",
                    client_secret: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    'grant_type?': "'authorization_code' | 'client_credentials'",
                    'props?': type({ '[string]': 'unknown' }),
                    redirect_url: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    type: "'OAUTH2'",
                  }),
                  scope: "'PLATFORM'",
                  projectIds: 'string[]',
                  'externalId?': 'string',
                  'preSelectForNewProjects?': 'boolean',
                }),
              ),
            ).or(
              type({
                displayName: 'string',
                pieceName: 'string',
                'metadata?': type({ '[string]': 'unknown' }),
                'pieceVersion?': 'string',
                type: "'CLOUD_OAUTH2'",
                value: type({
                  client_id: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  code: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  'code_challenge?': 'string',
                  scope: 'string',
                  'authorization_method?': "'HEADER' | 'BODY'",
                  'props?': type({ '[string]': 'unknown' }),
                  type: "'CLOUD_OAUTH2'",
                }),
                scope: "'PLATFORM'",
                projectIds: 'string[]',
                'externalId?': 'string',
                'preSelectForNewProjects?': 'boolean',
              }),
            ),
          ).or(
            type({
              displayName: 'string',
              pieceName: 'string',
              'metadata?': type({ '[string]': 'unknown' }),
              'pieceVersion?': 'string',
              type: "'PLATFORM_OAUTH2'",
              value: type({
                client_id: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                code: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                'code_challenge?': 'string',
                scope: 'string',
                'authorization_method?': "'HEADER' | 'BODY'",
                'props?': type({ '[string]': 'unknown' }),
                type: "'PLATFORM_OAUTH2'",
                redirect_url: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
              scope: "'PLATFORM'",
              projectIds: 'string[]',
              'externalId?': 'string',
              'preSelectForNewProjects?': 'boolean',
            }),
          ),
        ).or(
          type({
            displayName: 'string',
            pieceName: 'string',
            'metadata?': type({ '[string]': 'unknown' }),
            'pieceVersion?': 'string',
            type: "'BASIC_AUTH'",
            value: type({
              username: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              password: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              type: "'BASIC_AUTH'",
            }),
            scope: "'PLATFORM'",
            projectIds: 'string[]',
            'externalId?': 'string',
            'preSelectForNewProjects?': 'boolean',
          }),
        ),
      ).or(
        type({
          displayName: 'string',
          pieceName: 'string',
          'metadata?': type({ '[string]': 'unknown' }),
          'pieceVersion?': 'string',
          type: "'CUSTOM_AUTH'",
          value: type({ type: "'CUSTOM_AUTH'", props: type({ '[string]': 'unknown' }) }),
          scope: "'PLATFORM'",
          projectIds: 'string[]',
          'externalId?': 'string',
          'preSelectForNewProjects?': 'boolean',
        }),
      ),
    ).or(
      type({
        displayName: 'string',
        pieceName: 'string',
        'metadata?': type({ '[string]': 'unknown' }),
        'pieceVersion?': 'string',
        type: "'NO_AUTH'",
        value: type({ type: "'NO_AUTH'" }),
        scope: "'PLATFORM'",
        projectIds: 'string[]',
        'externalId?': 'string',
        'preSelectForNewProjects?': 'boolean',
      }),
    ),
  )
  .output(AppConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GlobalConnectionsId = os
  .route({
    method: 'POST',
    path: '/v1/global-connections/{id}',
    tags: ['global-connections'],
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string').and(/^[0-9a-zA-Z]{21}$/),
      displayName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'projectIds?': type('string[]'),
      'metadata?': type({ '[string]': 'unknown' }),
      'preSelectForNewProjects?': type('boolean'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1GlobalConnectionsId = os
  .route({
    method: 'DELETE',
    path: '/v1/global-connections/{id}',
    tags: ['global-connections'],
    successStatus: 204,
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EmbedSubdomainAllowedEmbedOrigins = os
  .route({
    method: 'POST',
    path: '/v1/embed-subdomain/allowed-embed-origins',
    tags: ['embedding'],
    description:
      'Add origins to the list allowed to embed this platform in an iframe. Existing origins are preserved; duplicates are ignored.',
    successDescription: 'Default Response',
  })
  .input(EmbeddingInputSchema)
  .output(type({ allowedEmbedOrigins: 'string[]', '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AgentsConversations = os
  .route({
    method: 'GET',
    path: '/v1/agents/conversations',
    tags: ['agent'],
    successDescription: 'Default Response',
  })
  .input(
    type({
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AgentsConversations = os
  .route({
    method: 'POST',
    path: '/v1/agents/conversations',
    tags: ['agent'],
    successDescription: 'Default Response',
  })
  .input(type({ 'title?': 'string | null', 'modelName?': 'string | null' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AgentsConversationsId = os
  .route({
    method: 'GET',
    path: '/v1/agents/conversations/{id}',
    tags: ['agent'],
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AgentsConversationsId = os
  .route({
    method: 'POST',
    path: '/v1/agents/conversations/{id}',
    tags: ['agent'],
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string'),
      'title?': type('string | null'),
      'modelName?': type('string | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AgentsConversationsId = os
  .route({
    method: 'DELETE',
    path: '/v1/agents/conversations/{id}',
    tags: ['agent'],
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AgentsConversationsIdMessages = os
  .route({
    method: 'GET',
    path: '/v1/agents/conversations/{id}/messages',
    tags: ['agent'],
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AgentsConversationsIdMessages = os
  .route({
    method: 'POST',
    path: '/v1/agents/conversations/{id}/messages',
    tags: ['agent'],
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string'),
      content: type('string').narrow(
        (data, ctx) => [...data].length <= 51200 || ctx.mustBe('at most 51200 characters'),
      ),
      'files?': type(
        type(
          type({
            name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            mimeType:
              "'image/png' | 'image/jpeg' | 'image/gif' | 'image/webp' | 'text/plain' | 'text/csv' | 'text/markdown' | 'application/json' | 'application/pdf'",
            data: type('string').narrow(
              (data, ctx) =>
                [...data].length <= 13981014 || ctx.mustBe('at most 13981014 characters'),
            ),
          }),
        ).array(),
      ).and(type('unknown[] <= 10')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AgentsToolApprovalsGateId = os
  .route({
    method: 'POST',
    path: '/v1/agents/tool-approvals/{gateId}',
    tags: ['agent'],
    successDescription: 'Default Response',
  })
  .input(type({ gateId: type('string'), approved: type('boolean') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PlatformConfigurations = os
  .route({
    method: 'POST',
    path: '/v1/platform-configurations',
    tags: ['platform-configuration'],
    description:
      'Update platform settings, including the default chat model and whether specific AI models are visible to builders.',
    successDescription: 'Default Response',
  })
  .input(
    type({
      'isProductTelemetryEnabled?': 'boolean',
      'isInfraSetupTelemetryEnabled?': 'boolean',
      'maxBarrierSignals?': 'number.integer >= 1 & number.integer <= 10000',
      'aiSpecificModelsVisible?': 'boolean',
      'defaultChatModel?': type(
        type(type({ type: "'tier'", tierId: 'string' })).or(
          type({
            type: "'model'",
            provider: type.enumerated(
              'openai',
              'openrouter',
              'anthropic',
              'azure',
              'google',
              'activepieces',
              'cloudflare-gateway',
              'custom',
              'bedrock',
              'vertex',
              'mistral',
              'xai',
              'deepseek',
              'zai',
              'qwen',
              'minimax',
              'moonshot',
              'meta',
              'nvidia',
            ),
            providerConfigId: 'string',
            modelId: 'string',
          }),
        ),
      ).or('null'),
    }),
  )
  .output(
    type({
      id: 'string',
      created: 'string',
      updated: 'string',
      platformId: 'string',
      isProductTelemetryEnabled: 'boolean',
      isInfraSetupTelemetryEnabled: 'boolean',
      maxBarrierSignals: 'number.integer >= 1 & number.integer <= 10000',
      aiSpecificModelsVisible: 'boolean',
      'defaultChatModel?': type(
        type(type({ type: "'tier'", tierId: 'string', '+': 'reject' })).or(
          type({
            type: "'model'",
            provider: type.enumerated(
              'openai',
              'openrouter',
              'anthropic',
              'azure',
              'google',
              'activepieces',
              'cloudflare-gateway',
              'custom',
              'bedrock',
              'vertex',
              'mistral',
              'xai',
              'deepseek',
              'zai',
              'qwen',
              'minimax',
              'moonshot',
              'meta',
              'nvidia',
            ),
            providerConfigId: 'string',
            modelId: 'string',
            '+': 'reject',
          }),
        ),
      ).or('null'),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AiProvidersConfigs = os
  .route({
    method: 'GET',
    path: '/v1/ai-providers/configs',
    tags: ['ai-providers'],
    description: 'List the AI provider keys connected to the platform. Secrets are never returned.',
    successDescription: 'Default Response',
  })
  .output(
    type(
      type({
        id: 'string',
        name: 'string',
        provider: type.enumerated(
          'openai',
          'openrouter',
          'anthropic',
          'azure',
          'google',
          'activepieces',
          'cloudflare-gateway',
          'custom',
          'bedrock',
          'vertex',
          'mistral',
          'xai',
          'deepseek',
          'zai',
          'qwen',
          'minimax',
          'moonshot',
          'meta',
          'nvidia',
        ),
        config: type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type({
                                apiKeyHeader: 'string',
                                baseUrl: 'string',
                                models: type(
                                  type({
                                    modelId: 'string',
                                    modelName: 'string',
                                    modelType: "'image' | 'text'",
                                  }),
                                ).array(),
                                'defaultHeaders?': type({ '[string]': 'string' }),
                                'apiStyle?': "'chat' | 'responses'",
                              }),
                            ).or(
                              type({
                                accountId: 'string',
                                gatewayId: 'string',
                                models: type(
                                  type({
                                    modelId: 'string',
                                    modelName: 'string',
                                    modelType: "'image' | 'text'",
                                  }),
                                ).array(),
                                'vertexProject?': 'string',
                                'vertexRegion?': 'string',
                              }),
                            ),
                          ).or(type({ resourceName: 'string', 'apiVersion?': 'string' })),
                        ).or(
                          type({
                            project: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                            region: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                            models: type(
                              type({
                                modelId: 'string',
                                modelName: 'string',
                                modelType: "'image' | 'text'",
                              }),
                            ).array(),
                          }),
                        ),
                      ).or(
                        type({
                          region: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ),
                    ).or(type({})),
                  ).or(type({})),
                ).or(type({})),
              ).or(type({})),
            ).or(type({})),
          ).or(type({})),
        ).or(type({})),
        enabledForChat: 'boolean',
        modelScope: "'all' | 'selected'",
        modelIds: 'string[]',
        projectScope: "'all' | 'selected' | 'except'",
        projectIds: 'string[]',
        status: "'active' | 'out_of_credits' | 'rejected' | 'unreachable'",
        statusReason: 'string | null',
        statusUpdated: 'string | null',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AiProvidersConfigsIdModels = os
  .route({
    method: 'GET',
    path: '/v1/ai-providers/configs/{id}/models',
    tags: ['ai-providers'],
    description: 'List the models an AI provider key can run.',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .output(
    type(
      type({
        id: 'string',
        name: 'string',
        type: "'image' | 'text'",
        'metadata?': type({
          'contextTokens?': 'number',
          'maxOutputTokens?': 'number',
          'releaseDate?': 'string',
          'inputCostPerMillionTokens?': 'number',
          'outputCostPerMillionTokens?': 'number',
          'cacheReadCostPerMillionTokens?': 'number',
          'cacheWriteCostPerMillionTokens?': 'number',
          'supportsToolCalling?': 'boolean',
          'supportsReasoning?': 'boolean',
          'supportsVision?': 'boolean',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AiProvidersConfigsIdSuggestedModels = os
  .route({
    method: 'GET',
    path: '/v1/ai-providers/configs/{id}/suggested-models',
    tags: ['ai-providers'],
    description:
      'Suggest model ids for a key whose provider has no model list (Other, OpenAI compatible).',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AiProvidersModelOptionsPlatform = os
  .route({
    method: 'GET',
    path: '/v1/ai-providers/model-options/platform',
    tags: ['ai-providers'],
    description:
      'List every model the platform can offer for a surface (chat or flows), grouped by key.',
    successDescription: 'Default Response',
  })
  .input(type({ surface: type("'flow' | 'agent' | 'chat'") }))
  .output(
    type({
      tiers: type(
        type({
          id: 'string',
          name: 'string',
          emoji: 'string',
          'description?': 'string | null',
          isDefault: 'boolean',
          isFast: 'boolean',
          main: type({
            provider: type.enumerated(
              'openai',
              'openrouter',
              'anthropic',
              'azure',
              'google',
              'activepieces',
              'cloudflare-gateway',
              'custom',
              'bedrock',
              'vertex',
              'mistral',
              'xai',
              'deepseek',
              'zai',
              'qwen',
              'minimax',
              'moonshot',
              'meta',
              'nvidia',
            ),
            modelId: 'string',
            name: 'string',
            keyName: 'string',
            'metadata?': type({
              'contextTokens?': 'number',
              'maxOutputTokens?': 'number',
              'releaseDate?': 'string',
              'inputCostPerMillionTokens?': 'number',
              'outputCostPerMillionTokens?': 'number',
              'cacheReadCostPerMillionTokens?': 'number',
              'cacheWriteCostPerMillionTokens?': 'number',
              'supportsToolCalling?': 'boolean',
              'supportsReasoning?': 'boolean',
              'supportsVision?': 'boolean',
              '+': 'reject',
            }),
            '+': 'reject',
          }),
          fallbacks: type(
            type({
              provider: type.enumerated(
                'openai',
                'openrouter',
                'anthropic',
                'azure',
                'google',
                'activepieces',
                'cloudflare-gateway',
                'custom',
                'bedrock',
                'vertex',
                'mistral',
                'xai',
                'deepseek',
                'zai',
                'qwen',
                'minimax',
                'moonshot',
                'meta',
                'nvidia',
              ),
              modelId: 'string',
              name: 'string',
              keyName: 'string',
              'metadata?': type({
                'contextTokens?': 'number',
                'maxOutputTokens?': 'number',
                'releaseDate?': 'string',
                'inputCostPerMillionTokens?': 'number',
                'outputCostPerMillionTokens?': 'number',
                'cacheReadCostPerMillionTokens?': 'number',
                'cacheWriteCostPerMillionTokens?': 'number',
                'supportsToolCalling?': 'boolean',
                'supportsReasoning?': 'boolean',
                'supportsVision?': 'boolean',
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).array(),
          '+': 'reject',
        }),
      ).array(),
      'credits?': type(
        type({
          providerConfigId: 'string',
          defaultTierId: 'string',
          tiers: type(
            type({
              id: 'string',
              label: 'string',
              model: type({
                provider: type.enumerated(
                  'openai',
                  'openrouter',
                  'anthropic',
                  'azure',
                  'google',
                  'activepieces',
                  'cloudflare-gateway',
                  'custom',
                  'bedrock',
                  'vertex',
                  'mistral',
                  'xai',
                  'deepseek',
                  'zai',
                  'qwen',
                  'minimax',
                  'moonshot',
                  'meta',
                  'nvidia',
                ),
                modelId: 'string',
                name: 'string',
                keyName: 'string',
                'metadata?': type({
                  'contextTokens?': 'number',
                  'maxOutputTokens?': 'number',
                  'releaseDate?': 'string',
                  'inputCostPerMillionTokens?': 'number',
                  'outputCostPerMillionTokens?': 'number',
                  'cacheReadCostPerMillionTokens?': 'number',
                  'cacheWriteCostPerMillionTokens?': 'number',
                  'supportsToolCalling?': 'boolean',
                  'supportsReasoning?': 'boolean',
                  'supportsVision?': 'boolean',
                  '+': 'reject',
                }),
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).array(),
          '+': 'reject',
        }),
      ).or('null'),
      keys: type(
        type({
          providerConfigId: 'string',
          provider: type.enumerated(
            'openai',
            'openrouter',
            'anthropic',
            'azure',
            'google',
            'activepieces',
            'cloudflare-gateway',
            'custom',
            'bedrock',
            'vertex',
            'mistral',
            'xai',
            'deepseek',
            'zai',
            'qwen',
            'minimax',
            'moonshot',
            'meta',
            'nvidia',
          ),
          name: 'string',
          models: type(
            type({
              id: 'string',
              name: 'string',
              type: "'image' | 'text'",
              'metadata?': type({
                'contextTokens?': 'number',
                'maxOutputTokens?': 'number',
                'releaseDate?': 'string',
                'inputCostPerMillionTokens?': 'number',
                'outputCostPerMillionTokens?': 'number',
                'cacheReadCostPerMillionTokens?': 'number',
                'cacheWriteCostPerMillionTokens?': 'number',
                'supportsToolCalling?': 'boolean',
                'supportsReasoning?': 'boolean',
                'supportsVision?': 'boolean',
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).array(),
          '+': 'reject',
        }),
      ).array(),
      'defaultChoice?': type(
        type(type({ type: "'tier'", tierId: 'string', '+': 'reject' })).or(
          type({
            type: "'model'",
            provider: type.enumerated(
              'openai',
              'openrouter',
              'anthropic',
              'azure',
              'google',
              'activepieces',
              'cloudflare-gateway',
              'custom',
              'bedrock',
              'vertex',
              'mistral',
              'xai',
              'deepseek',
              'zai',
              'qwen',
              'minimax',
              'moonshot',
              'meta',
              'nvidia',
            ),
            providerConfigId: 'string',
            modelId: 'string',
            '+': 'reject',
          }),
        ),
      ).or('null'),
      movedTiers: type({ '[string]': 'string' }),
      specificModelsHidden: 'boolean',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AiProviders = os
  .route({
    method: 'POST',
    path: '/v1/ai-providers',
    tags: ['ai-providers'],
    description:
      'Connect a new AI provider key. The credentials are checked with the provider before saving.',
    successDescription: 'Default Response',
  })
  .input(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type({
                                          displayName: type('string').narrow(
                                            (data, ctx) =>
                                              [...data].length >= 1 ||
                                              ctx.mustBe('at least 1 character'),
                                          ),
                                          provider: "'openai'",
                                          config: type({}),
                                          auth: type({ apiKey: 'string', '+': 'reject' }),
                                        }),
                                      ).or(
                                        type({
                                          displayName: type('string').narrow(
                                            (data, ctx) =>
                                              [...data].length >= 1 ||
                                              ctx.mustBe('at least 1 character'),
                                          ),
                                          provider: "'openrouter'",
                                          config: type({}),
                                          auth: type({ apiKey: 'string', '+': 'reject' }),
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        displayName: type('string').narrow(
                                          (data, ctx) =>
                                            [...data].length >= 1 ||
                                            ctx.mustBe('at least 1 character'),
                                        ),
                                        provider: "'anthropic'",
                                        config: type({}),
                                        auth: type({ apiKey: 'string', '+': 'reject' }),
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      displayName: type('string').narrow(
                                        (data, ctx) =>
                                          [...data].length >= 1 ||
                                          ctx.mustBe('at least 1 character'),
                                      ),
                                      provider: "'azure'",
                                      config: type({
                                        resourceName: 'string',
                                        'apiVersion?': 'string',
                                      }),
                                      auth: type({ apiKey: 'string', '+': 'reject' }),
                                    }),
                                  ),
                                ).or(
                                  type({
                                    displayName: type('string').narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    ),
                                    provider: "'google'",
                                    config: type({}),
                                    auth: type({ apiKey: 'string', '+': 'reject' }),
                                  }),
                                ),
                              ).or(
                                type({
                                  displayName: type('string').narrow(
                                    (data, ctx) =>
                                      [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                  ),
                                  provider: "'cloudflare-gateway'",
                                  config: type({
                                    accountId: 'string',
                                    gatewayId: 'string',
                                    models: type(
                                      type({
                                        modelId: 'string',
                                        modelName: 'string',
                                        modelType: "'image' | 'text'",
                                      }),
                                    ).array(),
                                    'vertexProject?': 'string',
                                    'vertexRegion?': 'string',
                                  }),
                                  auth: type({ apiKey: 'string', '+': 'reject' }),
                                }),
                              ),
                            ).or(
                              type({
                                displayName: type('string').narrow(
                                  (data, ctx) =>
                                    [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                ),
                                provider: "'custom'",
                                config: type({
                                  apiKeyHeader: 'string',
                                  baseUrl: 'string',
                                  models: type(
                                    type({
                                      modelId: 'string',
                                      modelName: 'string',
                                      modelType: "'image' | 'text'",
                                    }),
                                  ).array(),
                                  'defaultHeaders?': type({ '[string]': 'string' }),
                                  'apiStyle?': "'chat' | 'responses'",
                                }),
                                auth: type({ apiKey: 'string', '+': 'reject' }),
                              }),
                            ),
                          ).or(
                            type({
                              displayName: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              ),
                              provider: "'activepieces'",
                              config: type({}),
                              auth: type({ apiKey: 'string', apiKeyHash: 'string', '+': 'reject' }),
                            }),
                          ),
                        ).or(
                          type({
                            displayName: type('string').narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            ),
                            provider: "'bedrock'",
                            config: type({
                              region: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              ),
                            }),
                            auth: type({
                              accessKeyId: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              ),
                              secretAccessKey: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              ),
                              'sessionToken?': 'string',
                              '+': 'reject',
                            }),
                          }),
                        ),
                      ).or(
                        type({
                          displayName: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          provider: "'vertex'",
                          config: type({
                            project: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                            region: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                            models: type(
                              type({
                                modelId: 'string',
                                modelName: 'string',
                                modelType: "'image' | 'text'",
                              }),
                            ).array(),
                          }),
                          auth: type({
                            serviceAccountJson: type('string').narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            ),
                            '+': 'reject',
                          }),
                        }),
                      ),
                    ).or(
                      type({
                        displayName: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        provider: "'mistral'",
                        config: type({}),
                        auth: type({ apiKey: 'string', '+': 'reject' }),
                      }),
                    ),
                  ).or(
                    type({
                      displayName: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      provider: "'xai'",
                      config: type({}),
                      auth: type({ apiKey: 'string', '+': 'reject' }),
                    }),
                  ),
                ).or(
                  type({
                    displayName: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    provider: "'deepseek'",
                    config: type({}),
                    auth: type({ apiKey: 'string', '+': 'reject' }),
                  }),
                ),
              ).or(
                type({
                  displayName: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  provider: "'zai'",
                  config: type({}),
                  auth: type({ apiKey: 'string', '+': 'reject' }),
                }),
              ),
            ).or(
              type({
                displayName: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                provider: "'qwen'",
                config: type({}),
                auth: type({ apiKey: 'string', '+': 'reject' }),
              }),
            ),
          ).or(
            type({
              displayName: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              provider: "'minimax'",
              config: type({}),
              auth: type({ apiKey: 'string', '+': 'reject' }),
            }),
          ),
        ).or(
          type({
            displayName: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            provider: "'moonshot'",
            config: type({}),
            auth: type({ apiKey: 'string', '+': 'reject' }),
          }),
        ),
      ).or(
        type({
          displayName: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          provider: "'meta'",
          config: type({}),
          auth: type({ apiKey: 'string', '+': 'reject' }),
        }),
      ),
    ).or(
      type({
        displayName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        provider: "'nvidia'",
        config: type({}),
        auth: type({ apiKey: 'string', '+': 'reject' }),
      }),
    ),
  )
  .output(
    type({
      id: 'string',
      name: 'string',
      provider: type.enumerated(
        'openai',
        'openrouter',
        'anthropic',
        'azure',
        'google',
        'activepieces',
        'cloudflare-gateway',
        'custom',
        'bedrock',
        'vertex',
        'mistral',
        'xai',
        'deepseek',
        'zai',
        'qwen',
        'minimax',
        'moonshot',
        'meta',
        'nvidia',
      ),
      config: type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type({
                              apiKeyHeader: 'string',
                              baseUrl: 'string',
                              models: type(
                                type({
                                  modelId: 'string',
                                  modelName: 'string',
                                  modelType: "'image' | 'text'",
                                }),
                              ).array(),
                              'defaultHeaders?': type({ '[string]': 'string' }),
                              'apiStyle?': "'chat' | 'responses'",
                            }),
                          ).or(
                            type({
                              accountId: 'string',
                              gatewayId: 'string',
                              models: type(
                                type({
                                  modelId: 'string',
                                  modelName: 'string',
                                  modelType: "'image' | 'text'",
                                }),
                              ).array(),
                              'vertexProject?': 'string',
                              'vertexRegion?': 'string',
                            }),
                          ),
                        ).or(type({ resourceName: 'string', 'apiVersion?': 'string' })),
                      ).or(
                        type({
                          project: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                          region: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                          models: type(
                            type({
                              modelId: 'string',
                              modelName: 'string',
                              modelType: "'image' | 'text'",
                            }),
                          ).array(),
                        }),
                      ),
                    ).or(
                      type({
                        region: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ),
                  ).or(type({})),
                ).or(type({})),
              ).or(type({})),
            ).or(type({})),
          ).or(type({})),
        ).or(type({})),
      ).or(type({})),
      enabledForChat: 'boolean',
      modelScope: "'all' | 'selected'",
      modelIds: 'string[]',
      projectScope: "'all' | 'selected' | 'except'",
      projectIds: 'string[]',
      status: "'active' | 'out_of_credits' | 'rejected' | 'unreachable'",
      statusReason: 'string | null',
      statusUpdated: 'string | null',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AiProvidersIdRecheck = os
  .route({
    method: 'POST',
    path: '/v1/ai-providers/{id}/recheck',
    tags: ['ai-providers'],
    description: 'Check an AI provider key against its provider again and return its status.',
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .output(
    type({ status: "'active' | 'out_of_credits' | 'rejected' | 'unreachable'", '+': 'reject' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AiProvidersId = os
  .route({
    method: 'POST',
    path: '/v1/ai-providers/{id}',
    tags: ['ai-providers'],
    description: 'Update an AI provider key: its name, credentials, model scope or project access.',
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string'),
      displayName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'config?': type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type({
                              apiKeyHeader: 'string',
                              baseUrl: 'string',
                              models: type(
                                type({
                                  modelId: 'string',
                                  modelName: 'string',
                                  modelType: "'image' | 'text'",
                                }),
                              ).array(),
                              'defaultHeaders?': type({ '[string]': 'string' }),
                              'apiStyle?': "'chat' | 'responses'",
                            }),
                          ).or(
                            type({
                              accountId: 'string',
                              gatewayId: 'string',
                              models: type(
                                type({
                                  modelId: 'string',
                                  modelName: 'string',
                                  modelType: "'image' | 'text'",
                                }),
                              ).array(),
                              'vertexProject?': 'string',
                              'vertexRegion?': 'string',
                            }),
                          ),
                        ).or(type({ resourceName: 'string', 'apiVersion?': 'string' })),
                      ).or(
                        type({
                          project: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                          region: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                          models: type(
                            type({
                              modelId: 'string',
                              modelName: 'string',
                              modelType: "'image' | 'text'",
                            }),
                          ).array(),
                        }),
                      ),
                    ).or(
                      type({
                        region: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ),
                  ).or(type({})),
                ).or(type({})),
              ).or(type({})),
            ).or(type({})),
          ).or(type({})),
        ).or(type({})),
      ).or(type({})),
      'auth?': type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(type({ apiKey: 'string', '+': 'reject' })).or(
                          type({ apiKey: 'string', '+': 'reject' }),
                        ),
                      ).or(type({ apiKey: 'string', '+': 'reject' })),
                    ).or(type({ apiKey: 'string', '+': 'reject' })),
                  ).or(type({ apiKey: 'string', '+': 'reject' })),
                ).or(type({ apiKey: 'string', '+': 'reject' })),
              ).or(type({ apiKey: 'string', '+': 'reject' })),
            ).or(type({ apiKey: 'string', apiKeyHash: 'string', '+': 'reject' })),
          ).or(
            type({
              accessKeyId: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              secretAccessKey: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'sessionToken?': 'string',
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            serviceAccountJson: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            '+': 'reject',
          }),
        ),
      ).or(type({ apiKey: 'string', '+': 'reject' })),
      'enabledForChat?': type('boolean'),
      'modelScope?': type("'all' | 'selected'"),
      'modelIds?': type('string[]'),
      'projectScope?': type("'all' | 'selected' | 'except'"),
      'projectIds?': type('string[]'),
    }),
  )
  .output(
    type({
      id: 'string',
      name: 'string',
      provider: type.enumerated(
        'openai',
        'openrouter',
        'anthropic',
        'azure',
        'google',
        'activepieces',
        'cloudflare-gateway',
        'custom',
        'bedrock',
        'vertex',
        'mistral',
        'xai',
        'deepseek',
        'zai',
        'qwen',
        'minimax',
        'moonshot',
        'meta',
        'nvidia',
      ),
      config: type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type({
                              apiKeyHeader: 'string',
                              baseUrl: 'string',
                              models: type(
                                type({
                                  modelId: 'string',
                                  modelName: 'string',
                                  modelType: "'image' | 'text'",
                                }),
                              ).array(),
                              'defaultHeaders?': type({ '[string]': 'string' }),
                              'apiStyle?': "'chat' | 'responses'",
                            }),
                          ).or(
                            type({
                              accountId: 'string',
                              gatewayId: 'string',
                              models: type(
                                type({
                                  modelId: 'string',
                                  modelName: 'string',
                                  modelType: "'image' | 'text'",
                                }),
                              ).array(),
                              'vertexProject?': 'string',
                              'vertexRegion?': 'string',
                            }),
                          ),
                        ).or(type({ resourceName: 'string', 'apiVersion?': 'string' })),
                      ).or(
                        type({
                          project: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                          region: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                          models: type(
                            type({
                              modelId: 'string',
                              modelName: 'string',
                              modelType: "'image' | 'text'",
                            }),
                          ).array(),
                        }),
                      ),
                    ).or(
                      type({
                        region: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ),
                  ).or(type({})),
                ).or(type({})),
              ).or(type({})),
            ).or(type({})),
          ).or(type({})),
        ).or(type({})),
      ).or(type({})),
      enabledForChat: 'boolean',
      modelScope: "'all' | 'selected'",
      modelIds: 'string[]',
      projectScope: "'all' | 'selected' | 'except'",
      projectIds: 'string[]',
      status: "'active' | 'out_of_credits' | 'rejected' | 'unreachable'",
      statusReason: 'string | null',
      statusUpdated: 'string | null',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AiProvidersId = os
  .route({
    method: 'DELETE',
    path: '/v1/ai-providers/{id}',
    tags: ['ai-providers'],
    description: 'Delete an AI provider key. Fails while a tier still uses it.',
    successStatus: 204,
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PlatformModelTiersAdmin = os
  .route({
    method: 'GET',
    path: '/v1/platform-model-tiers/admin',
    tags: ['ai-model-tiers'],
    description: 'List the platform model tiers with their main model and fallbacks.',
    successDescription: 'Default Response',
  })
  .output(
    type(
      type({
        id: 'string',
        created: 'string',
        updated: 'string',
        platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
        name: 'string',
        emoji: 'string',
        'description?': 'string | null',
        position: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
        entries: type(
          type({
            configId: type('string').and(/^[0-9a-zA-Z]{21}$/),
            modelId: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
            '+': 'reject',
          }),
        ).array(),
        isDefault: 'boolean',
        isFast: 'boolean',
        'thinkingBudget?':
          'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
        'deleted?': 'string | null',
        'replacedBy?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).or('null'),
        '+': 'reject',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PlatformModelTiers = os
  .route({
    method: 'POST',
    path: '/v1/platform-model-tiers',
    tags: ['ai-model-tiers'],
    description: 'Create a model tier: a named main model with fallbacks that builders pick.',
    successDescription: 'Default Response',
  })
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      emoji: type('string')
        .and(/^(\p{Extended_Pictographic}|\p{Regional_Indicator})/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters')),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'),
        ),
      ).or('null'),
      entries: type(
        type(
          type({
            configId: type('string').and(/^[0-9a-zA-Z]{21}$/),
            modelId: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
          }),
        ).array(),
      ).and(type('1 <= unknown[] <= 5')),
      'thinkingBudget?': 'number.integer >= -9007199254740991 & number.integer <= 64000 | null',
    }),
  )
  .output(
    type({
      id: 'string',
      created: 'string',
      updated: 'string',
      platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
      name: 'string',
      emoji: 'string',
      'description?': 'string | null',
      position: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
      entries: type(
        type({
          configId: type('string').and(/^[0-9a-zA-Z]{21}$/),
          modelId: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
          '+': 'reject',
        }),
      ).array(),
      isDefault: 'boolean',
      isFast: 'boolean',
      'thinkingBudget?':
        'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
      'deleted?': 'string | null',
      'replacedBy?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).or('null'),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PlatformModelTiersReorder = os
  .route({
    method: 'POST',
    path: '/v1/platform-model-tiers/reorder',
    tags: ['ai-model-tiers'],
    description: 'Set the order tiers appear in for builders.',
    successDescription: 'Default Response',
  })
  .input(
    type({
      tierIds: type(type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array()).and(
        type('unknown[] >= 1'),
      ),
    }),
  )
  .output(
    type(
      type({
        id: 'string',
        created: 'string',
        updated: 'string',
        platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
        name: 'string',
        emoji: 'string',
        'description?': 'string | null',
        position: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
        entries: type(
          type({
            configId: type('string').and(/^[0-9a-zA-Z]{21}$/),
            modelId: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
            '+': 'reject',
          }),
        ).array(),
        isDefault: 'boolean',
        isFast: 'boolean',
        'thinkingBudget?':
          'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
        'deleted?': 'string | null',
        'replacedBy?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).or('null'),
        '+': 'reject',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PlatformModelTiersId = os
  .route({
    method: 'POST',
    path: '/v1/platform-model-tiers/{id}',
    tags: ['ai-model-tiers'],
    description: 'Update a model tier: its name, models, fallbacks or default flags.',
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string').and(/^[0-9a-zA-Z]{21}$/),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'emoji?': type('string')
        .and(/^(\p{Extended_Pictographic}|\p{Regional_Indicator})/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters')),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'),
        ),
      ).or('null'),
      'entries?': type(
        type(
          type({
            configId: type('string').and(/^[0-9a-zA-Z]{21}$/),
            modelId: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
          }),
        ).array(),
      ).and(type('1 <= unknown[] <= 5')),
      'thinkingBudget?': type(
        'number.integer >= -9007199254740991 & number.integer <= 64000 | null',
      ),
      'isDefault?': type('true'),
      'isFast?': type('true'),
    }),
  )
  .output(
    type({
      id: 'string',
      created: 'string',
      updated: 'string',
      platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
      name: 'string',
      emoji: 'string',
      'description?': 'string | null',
      position: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
      entries: type(
        type({
          configId: type('string').and(/^[0-9a-zA-Z]{21}$/),
          modelId: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
          '+': 'reject',
        }),
      ).array(),
      isDefault: 'boolean',
      isFast: 'boolean',
      'thinkingBudget?':
        'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
      'deleted?': 'string | null',
      'replacedBy?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).or('null'),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1PlatformModelTiersId = os
  .route({
    method: 'DELETE',
    path: '/v1/platform-model-tiers/{id}',
    tags: ['ai-model-tiers'],
    description: 'Delete a model tier.',
    successStatus: 204,
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string').and(/^[0-9a-zA-Z]{21}$/),
      'replacedBy?': type('string').and(/^[0-9a-zA-Z]{21}$/),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AiTools = os
  .route({
    method: 'GET',
    path: '/v1/ai-tools',
    tags: ['ai-capabilities'],
    description:
      'List the configured AI capabilities (web search, web scraping, image generation, embeddings). Secrets are never returned.',
    successDescription: 'Default Response',
  })
  .output(
    type(
      type({
        id: 'string',
        capability: "'WEB_SEARCH' | 'WEB_SCRAPING' | 'IMAGE_GENERATION' | 'EMBEDDINGS'",
        provider: "'tavily' | 'firecrawl' | 'apify' | 'fal' | 'ai_provider'",
        config: type(type({ '[string]': 'unknown' })).or('null'),
        enabled: 'boolean',
        hasApiKey: 'boolean',
        '+': 'reject',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AiTools = os
  .route({
    method: 'POST',
    path: '/v1/ai-tools',
    tags: ['ai-capabilities'],
    description: 'Set up an AI capability with a service API key or one of your AI provider keys.',
    successDescription: 'Default Response',
  })
  .input(
    type({
      capability: "'WEB_SEARCH' | 'WEB_SCRAPING' | 'IMAGE_GENERATION' | 'EMBEDDINGS'",
      provider: "'tavily' | 'firecrawl' | 'apify' | 'fal' | 'ai_provider'",
      'auth?': type({
        apiKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
      'config?': type({ '[string]': 'unknown' }),
      'enabled?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AiToolsId = os
  .route({
    method: 'POST',
    path: '/v1/ai-tools/{id}',
    tags: ['ai-capabilities'],
    description: 'Update an AI capability, for example to turn it back on with its saved key.',
    successDescription: 'Default Response',
  })
  .input(
    type({
      id: type('string'),
      'provider?': type("'tavily' | 'firecrawl' | 'apify' | 'fal' | 'ai_provider'"),
      'auth?': type({
        apiKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
      'config?': type({ '[string]': 'unknown' }),
      'enabled?': type('boolean'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AiToolsId = os
  .route({
    method: 'DELETE',
    path: '/v1/ai-tools/{id}',
    tags: ['ai-capabilities'],
    description: 'Reset an AI capability so it falls back to the default AI provider.',
    successStatus: 204,
    successDescription: 'Default Response',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AiUsageOverview = os
  .route({
    method: 'GET',
    path: '/v1/ai-usage/overview',
    tags: ['ai-usage'],
    description: 'AI spend and calls for a period, with totals, trend and top items.',
    successDescription: 'Default Response',
  })
  .input(
    type({
      period: type(
        "'1h' | '6h' | '12h' | '24h' | '7d' | '30d' | '90d' | 'this-month' | 'last-month'",
      ),
      scope: type("'all' | 'production' | 'testing'"),
    }),
  )
  .output(
    type({
      history: type({
        trackingSince: 'string | null',
        hasAnyUsage: 'boolean',
        coveredDays: 'number',
        periodDays: 'number',
        currentCoverage: 'number',
        comparable: 'boolean',
        '+': 'reject',
      }),
      ranges: type({
        current: type({ start: 'string', end: 'string', '+': 'reject' }),
        previous: type({ start: 'string', end: 'string', '+': 'reject' }),
        '+': 'reject',
      }),
      totals: type({
        spendUsd: 'number',
        previousSpendUsd: 'number',
        calls: 'number',
        previousCalls: 'number',
        tokens: 'number',
        previousTokens: 'number',
        cacheShare: 'number',
        managedCredits: 'number',
        '+': 'reject',
      }),
      series: type(
        type({
          label: 'string',
          spendUsd: 'number | null',
          calls: 'number | null',
          tokens: 'number | null',
          previousSpendUsd: 'number | null',
          previousCalls: 'number | null',
          previousTokens: 'number | null',
          '+': 'reject',
        }),
      ).array(),
      bySource: type(
        type({
          source: "'flow-steps' | 'agent-steps' | 'agents' | 'chat' | 'knowledge-base'",
          spendUsd: 'number',
          '+': 'reject',
        }),
      ).array(),
      top: type({
        '[string]': type(
          type({
            dimension: "'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'",
            id: 'string',
            name: 'string | null',
            'parent?': 'string',
            'provider?': type.enumerated(
              'openai',
              'openrouter',
              'anthropic',
              'azure',
              'google',
              'activepieces',
              'cloudflare-gateway',
              'custom',
              'bedrock',
              'vertex',
              'mistral',
              'xai',
              'deepseek',
              'zai',
              'qwen',
              'minimax',
              'moonshot',
              'meta',
              'nvidia',
            ),
            'flowCount?': 'number',
            'agentCount?': 'number',
            spendUsd: 'number',
            previousSpendUsd: 'number',
            calls: 'number',
            tokens: 'number',
            comparable: 'boolean',
            'sharedUsd?': 'number',
            'inputPrice?': 'number',
            'outputPrice?': 'number',
            '+': 'reject',
          }),
        ).array(),
      }).narrow((data) =>
        Object.keys(data).every((key) =>
          ['project', 'flow', 'agent', 'user', 'key', 'model'].includes(key),
        ),
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AiUsageItems = os
  .route({
    method: 'GET',
    path: '/v1/ai-usage/items',
    tags: ['ai-usage'],
    description: 'AI spend broken down by project, flow, agent, user, key or model.',
    successDescription: 'Default Response',
  })
  .input(
    type({
      period: type(
        "'1h' | '6h' | '12h' | '24h' | '7d' | '30d' | '90d' | 'this-month' | 'last-month'",
      ),
      scope: type("'all' | 'production' | 'testing'"),
      dimension: type("'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'"),
    }),
  )
  .output(
    type({
      history: type({
        trackingSince: 'string | null',
        hasAnyUsage: 'boolean',
        coveredDays: 'number',
        periodDays: 'number',
        currentCoverage: 'number',
        comparable: 'boolean',
        '+': 'reject',
      }),
      ranges: type({
        current: type({ start: 'string', end: 'string', '+': 'reject' }),
        previous: type({ start: 'string', end: 'string', '+': 'reject' }),
        '+': 'reject',
      }),
      items: type(
        type({
          dimension: "'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'",
          id: 'string',
          name: 'string | null',
          'parent?': 'string',
          'provider?': type.enumerated(
            'openai',
            'openrouter',
            'anthropic',
            'azure',
            'google',
            'activepieces',
            'cloudflare-gateway',
            'custom',
            'bedrock',
            'vertex',
            'mistral',
            'xai',
            'deepseek',
            'zai',
            'qwen',
            'minimax',
            'moonshot',
            'meta',
            'nvidia',
          ),
          'flowCount?': 'number',
          'agentCount?': 'number',
          spendUsd: 'number',
          previousSpendUsd: 'number',
          calls: 'number',
          tokens: 'number',
          comparable: 'boolean',
          'sharedUsd?': 'number',
          'inputPrice?': 'number',
          'outputPrice?': 'number',
          '+': 'reject',
        }),
      ).array(),
      count: 'number',
      itemsSpendUsd: 'number',
      totalSpendUsd: 'number',
      truncated: 'boolean',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AiUsageItemsDimensionId = os
  .route({
    method: 'GET',
    path: '/v1/ai-usage/items/{dimension}/{id}',
    tags: ['ai-usage'],
    description: 'AI spend for one project, flow, agent, user, key or model.',
    successDescription: 'Default Response',
  })
  .input(
    type({
      dimension: type("'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'"),
      id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      period: type(
        "'1h' | '6h' | '12h' | '24h' | '7d' | '30d' | '90d' | 'this-month' | 'last-month'",
      ),
      scope: type("'all' | 'production' | 'testing'"),
    }),
  )
  .output(
    type({
      history: type({
        trackingSince: 'string | null',
        hasAnyUsage: 'boolean',
        coveredDays: 'number',
        periodDays: 'number',
        currentCoverage: 'number',
        comparable: 'boolean',
        '+': 'reject',
      }),
      ranges: type({
        current: type({ start: 'string', end: 'string', '+': 'reject' }),
        previous: type({ start: 'string', end: 'string', '+': 'reject' }),
        '+': 'reject',
      }),
      item: type({
        dimension: "'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'",
        id: 'string',
        name: 'string | null',
        'parent?': 'string',
        'provider?': type.enumerated(
          'openai',
          'openrouter',
          'anthropic',
          'azure',
          'google',
          'activepieces',
          'cloudflare-gateway',
          'custom',
          'bedrock',
          'vertex',
          'mistral',
          'xai',
          'deepseek',
          'zai',
          'qwen',
          'minimax',
          'moonshot',
          'meta',
          'nvidia',
        ),
        'flowCount?': 'number',
        'agentCount?': 'number',
        spendUsd: 'number',
        previousSpendUsd: 'number',
        calls: 'number',
        tokens: 'number',
        comparable: 'boolean',
        'sharedUsd?': 'number',
        'inputPrice?': 'number',
        'outputPrice?': 'number',
        '+': 'reject',
      }),
      series: type(
        type({
          label: 'string',
          spendUsd: 'number | null',
          calls: 'number | null',
          tokens: 'number | null',
          previousSpendUsd: 'number | null',
          previousCalls: 'number | null',
          previousTokens: 'number | null',
          '+': 'reject',
        }),
      ).array(),
      related: type({
        '[string]': type(
          type({
            dimension: "'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'",
            id: 'string',
            name: 'string | null',
            'parent?': 'string',
            'provider?': type.enumerated(
              'openai',
              'openrouter',
              'anthropic',
              'azure',
              'google',
              'activepieces',
              'cloudflare-gateway',
              'custom',
              'bedrock',
              'vertex',
              'mistral',
              'xai',
              'deepseek',
              'zai',
              'qwen',
              'minimax',
              'moonshot',
              'meta',
              'nvidia',
            ),
            'flowCount?': 'number',
            'agentCount?': 'number',
            spendUsd: 'number',
            previousSpendUsd: 'number',
            calls: 'number',
            tokens: 'number',
            comparable: 'boolean',
            'sharedUsd?': 'number',
            'inputPrice?': 'number',
            'outputPrice?': 'number',
            '+': 'reject',
          }),
        ).array(),
      }).narrow((data) =>
        Object.keys(data).every((key) =>
          ['project', 'flow', 'agent', 'user', 'key', 'model'].includes(key),
        ),
      ),
      'bySource?': type(
        type({
          source: "'flow-steps' | 'agent-steps' | 'agents' | 'chat' | 'knowledge-base'",
          spendUsd: 'number',
          '+': 'reject',
        }),
      ).array(),
      'runs?': 'number',
      'reportedUsd?': 'number',
      'estimatedUsd?': 'number',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
