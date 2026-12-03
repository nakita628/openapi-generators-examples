import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      cursor: v.optional(v.string()),
      projectId: v.string(),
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
  .input(v.object({ displayName: v.string(), projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FoldersId = os
  .route({
    method: 'GET',
    path: '/v1/folders/{id}',
    tags: ['folders'],
    description: 'Get a folder by id',
    successDescription: 'Default Response',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FoldersId = os
  .route({
    method: 'POST',
    path: '/v1/folders/{id}',
    tags: ['folders'],
    description: 'Update an existing folder',
    successDescription: 'Default Response',
  })
  .input(v.object({ id: v.string(), displayName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1FoldersId = os
  .route({
    method: 'DELETE',
    path: '/v1/folders/{id}',
    tags: ['folders'],
    description: 'Delete a folder',
    successDescription: 'Default Response',
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      folderId: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      cursor: v.optional(v.string()),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['ENABLED', 'DISABLED'])),
        ),
      ),
      projectId: v.string(),
      name: v.optional(v.string()),
      agentExternalIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      versionState: v.optional(v.picklist(['LOCKED', 'DRAFT'])),
      connectionExternalIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      externalIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      data: v.array(
        v.strictObject({
          id: v.string(),
          created: v.string(),
          updated: v.string(),
          projectId: v.string(),
          externalId: v.string(),
          ownerId: v.optional(v.union([v.string(), v.null()])),
          folderId: v.optional(v.union([v.string(), v.null()])),
          status: v.picklist(['ENABLED', 'DISABLED']),
          publishedVersionId: v.optional(v.union([v.string(), v.null()])),
          metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
          operationStatus: v.picklist(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
          timeSavedPerRun: v.optional(v.union([v.number(), v.null()])),
          templateId: v.optional(v.union([v.string(), v.null()])),
          version: v.strictObject({
            id: v.string(),
            created: v.string(),
            updated: v.string(),
            flowId: v.string(),
            displayName: v.string(),
            trigger: v.union([
              v.strictObject({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                nextAction: v.optional(v.any()),
                lastUpdatedDate: v.string(),
                type: v.literal('PIECE_TRIGGER'),
                settings: v.strictObject({
                  sampleData: v.optional(
                    v.partial(
                      v.strictObject({
                        sampleDataFileId: v.string(),
                        sampleDataInputFileId: v.string(),
                        lastTestDate: v.string(),
                      }),
                    ),
                  ),
                  propertySettings: v.record(
                    v.string(),
                    v.strictObject({
                      type: v.picklist(['MANUAL', 'DYNAMIC']),
                      schema: v.optional(v.any()),
                    }),
                  ),
                  customLogoUrl: v.optional(v.string()),
                  pieceName: v.string(),
                  pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
                  triggerName: v.optional(v.string()),
                  input: v.record(v.string(), v.any()),
                }),
              }),
              v.strictObject({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                nextAction: v.optional(v.any()),
                lastUpdatedDate: v.string(),
                type: v.literal('EMPTY'),
                settings: v.any(),
              }),
            ]),
            updatedBy: v.optional(v.union([v.string(), v.null()])),
            valid: v.boolean(),
            schemaVersion: v.optional(v.union([v.string(), v.null()])),
            agentIds: v.array(v.string()),
            state: v.picklist(['LOCKED', 'DRAFT']),
            connectionIds: v.array(v.string()),
            backupFiles: v.optional(v.union([v.record(v.string(), v.string()), v.null()])),
            notes: v.array(
              v.strictObject({
                id: v.string(),
                content: v.string(),
                ownerId: v.optional(v.union([v.string(), v.null()])),
                color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                position: v.strictObject({ x: v.number(), y: v.number() }),
                size: v.strictObject({ width: v.number(), height: v.number() }),
                createdAt: v.string(),
                updatedAt: v.string(),
              }),
            ),
          }),
          triggerSource: v.optional(
            v.partial(
              v.strictObject({
                schedule: v.union([
                  v.strictObject({
                    type: v.literal('CRON_EXPRESSION'),
                    cronExpression: v.string(),
                    timezone: v.string(),
                  }),
                  v.null(),
                ]),
              }),
            ),
          ),
        }),
      ),
      next: v.optional(v.union([v.string(), v.null()])),
      previous: v.optional(v.union([v.string(), v.null()])),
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
    v.object({
      displayName: v.string(),
      folderId: v.optional(v.string()),
      folderName: v.optional(v.string()),
      projectId: v.string(),
      templateId: v.optional(v.string()),
      metadata: v.optional(v.record(v.string(), v.any())),
    }),
  )
  .output(
    v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      projectId: v.string(),
      externalId: v.string(),
      ownerId: v.optional(v.union([v.string(), v.null()])),
      folderId: v.optional(v.union([v.string(), v.null()])),
      status: v.picklist(['ENABLED', 'DISABLED']),
      publishedVersionId: v.optional(v.union([v.string(), v.null()])),
      metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
      operationStatus: v.picklist(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
      timeSavedPerRun: v.optional(v.union([v.number(), v.null()])),
      templateId: v.optional(v.union([v.string(), v.null()])),
      version: v.strictObject({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        flowId: v.string(),
        displayName: v.string(),
        trigger: v.union([
          v.strictObject({
            name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
            valid: v.boolean(),
            displayName: v.string(),
            nextAction: v.optional(v.any()),
            lastUpdatedDate: v.string(),
            type: v.literal('PIECE_TRIGGER'),
            settings: v.strictObject({
              sampleData: v.optional(
                v.partial(
                  v.strictObject({
                    sampleDataFileId: v.string(),
                    sampleDataInputFileId: v.string(),
                    lastTestDate: v.string(),
                  }),
                ),
              ),
              propertySettings: v.record(
                v.string(),
                v.strictObject({
                  type: v.picklist(['MANUAL', 'DYNAMIC']),
                  schema: v.optional(v.any()),
                }),
              ),
              customLogoUrl: v.optional(v.string()),
              pieceName: v.string(),
              pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
              triggerName: v.optional(v.string()),
              input: v.record(v.string(), v.any()),
            }),
          }),
          v.strictObject({
            name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
            valid: v.boolean(),
            displayName: v.string(),
            nextAction: v.optional(v.any()),
            lastUpdatedDate: v.string(),
            type: v.literal('EMPTY'),
            settings: v.any(),
          }),
        ]),
        updatedBy: v.optional(v.union([v.string(), v.null()])),
        valid: v.boolean(),
        schemaVersion: v.optional(v.union([v.string(), v.null()])),
        agentIds: v.array(v.string()),
        state: v.picklist(['LOCKED', 'DRAFT']),
        connectionIds: v.array(v.string()),
        backupFiles: v.optional(v.union([v.record(v.string(), v.string()), v.null()])),
        notes: v.array(
          v.strictObject({
            id: v.string(),
            content: v.string(),
            ownerId: v.optional(v.union([v.string(), v.null()])),
            color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
            position: v.strictObject({ x: v.number(), y: v.number() }),
            size: v.strictObject({ width: v.number(), height: v.number() }),
            createdAt: v.string(),
            updatedAt: v.string(),
          }),
        ),
      }),
      triggerSource: v.optional(
        v.partial(
          v.strictObject({
            schedule: v.union([
              v.strictObject({
                type: v.literal('CRON_EXPRESSION'),
                cronExpression: v.string(),
                timezone: v.string(),
              }),
              v.null(),
            ]),
          }),
        ),
      ),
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
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      versionId: v.optional(v.string()),
    }),
  )
  .output(
    v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      projectId: v.string(),
      externalId: v.string(),
      ownerId: v.optional(v.union([v.string(), v.null()])),
      folderId: v.optional(v.union([v.string(), v.null()])),
      status: v.picklist(['ENABLED', 'DISABLED']),
      publishedVersionId: v.optional(v.union([v.string(), v.null()])),
      metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
      operationStatus: v.picklist(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
      timeSavedPerRun: v.optional(v.union([v.number(), v.null()])),
      templateId: v.optional(v.union([v.string(), v.null()])),
      version: v.strictObject({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        flowId: v.string(),
        displayName: v.string(),
        trigger: v.union([
          v.strictObject({
            name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
            valid: v.boolean(),
            displayName: v.string(),
            nextAction: v.optional(v.any()),
            lastUpdatedDate: v.string(),
            type: v.literal('PIECE_TRIGGER'),
            settings: v.strictObject({
              sampleData: v.optional(
                v.partial(
                  v.strictObject({
                    sampleDataFileId: v.string(),
                    sampleDataInputFileId: v.string(),
                    lastTestDate: v.string(),
                  }),
                ),
              ),
              propertySettings: v.record(
                v.string(),
                v.strictObject({
                  type: v.picklist(['MANUAL', 'DYNAMIC']),
                  schema: v.optional(v.any()),
                }),
              ),
              customLogoUrl: v.optional(v.string()),
              pieceName: v.string(),
              pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
              triggerName: v.optional(v.string()),
              input: v.record(v.string(), v.any()),
            }),
          }),
          v.strictObject({
            name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
            valid: v.boolean(),
            displayName: v.string(),
            nextAction: v.optional(v.any()),
            lastUpdatedDate: v.string(),
            type: v.literal('EMPTY'),
            settings: v.any(),
          }),
        ]),
        updatedBy: v.optional(v.union([v.string(), v.null()])),
        valid: v.boolean(),
        schemaVersion: v.optional(v.union([v.string(), v.null()])),
        agentIds: v.array(v.string()),
        state: v.picklist(['LOCKED', 'DRAFT']),
        connectionIds: v.array(v.string()),
        backupFiles: v.optional(v.union([v.record(v.string(), v.string()), v.null()])),
        notes: v.array(
          v.strictObject({
            id: v.string(),
            content: v.string(),
            ownerId: v.optional(v.union([v.string(), v.null()])),
            color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
            position: v.strictObject({ x: v.number(), y: v.number() }),
            size: v.strictObject({ width: v.number(), height: v.number() }),
            createdAt: v.string(),
            updatedAt: v.string(),
          }),
        ),
      }),
      triggerSource: v.optional(
        v.partial(
          v.strictObject({
            schedule: v.union([
              v.strictObject({
                type: v.literal('CRON_EXPRESSION'),
                cronExpression: v.string(),
                timezone: v.string(),
              }),
              v.null(),
            ]),
          }),
        ),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
  .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FlowsIdTemplate = os
  .route({
    method: 'GET',
    path: '/v1/flows/{id}/template',
    tags: ['flows'],
    description: 'Export flow as template',
    successDescription: 'Default Response',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      versionId: v.optional(v.string()),
    }),
  )
  .output(
    v.strictObject({
      name: v.string(),
      type: v.picklist(['OFFICIAL', 'SHARED', 'CUSTOM']),
      summary: v.string(),
      description: v.string(),
      tags: v.array(
        v.strictObject({
          title: v.string(),
          color: v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
          icon: v.optional(v.string()),
        }),
      ),
      blogUrl: v.optional(v.union([v.string(), v.null()])),
      metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
      author: v.string(),
      categories: v.array(v.string()),
      pieces: v.array(v.string()),
      flows: v.optional(
        v.array(
          v.strictObject({
            displayName: v.string(),
            trigger: v.union([
              v.strictObject({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                nextAction: v.optional(v.any()),
                lastUpdatedDate: v.string(),
                type: v.literal('PIECE_TRIGGER'),
                settings: v.strictObject({
                  sampleData: v.optional(
                    v.partial(
                      v.strictObject({
                        sampleDataFileId: v.string(),
                        sampleDataInputFileId: v.string(),
                        lastTestDate: v.string(),
                      }),
                    ),
                  ),
                  propertySettings: v.record(
                    v.string(),
                    v.strictObject({
                      type: v.picklist(['MANUAL', 'DYNAMIC']),
                      schema: v.optional(v.any()),
                    }),
                  ),
                  customLogoUrl: v.optional(v.string()),
                  pieceName: v.string(),
                  pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
                  triggerName: v.optional(v.string()),
                  input: v.record(v.string(), v.any()),
                }),
              }),
              v.strictObject({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                nextAction: v.optional(v.any()),
                lastUpdatedDate: v.string(),
                type: v.literal('EMPTY'),
                settings: v.any(),
              }),
            ]),
            valid: v.boolean(),
            schemaVersion: v.optional(v.union([v.string(), v.null()])),
            description: v.optional(v.string()),
            notes: v.optional(
              v.array(
                v.strictObject({
                  id: v.string(),
                  content: v.string(),
                  ownerId: v.optional(v.union([v.string(), v.null()])),
                  color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                  position: v.strictObject({ x: v.number(), y: v.number() }),
                  size: v.strictObject({ width: v.number(), height: v.number() }),
                  createdAt: v.string(),
                  updatedAt: v.string(),
                }),
              ),
            ),
          }),
        ),
      ),
      tables: v.optional(
        v.array(
          v.strictObject({
            name: v.string(),
            externalId: v.string(),
            fields: v.array(
              v.strictObject({
                name: v.string(),
                type: v.string(),
                data: v.optional(
                  v.union([
                    v.strictObject({ options: v.array(v.strictObject({ value: v.string() })) }),
                    v.null(),
                  ]),
                ),
                externalId: v.string(),
              }),
            ),
            status: v.optional(v.union([v.string(), v.null()])),
            trigger: v.optional(v.union([v.string(), v.null()])),
            data: v.optional(
              v.union([
                v.strictObject({
                  type: v.literal('CSV'),
                  rows: v.array(
                    v.array(v.strictObject({ fieldId: v.string(), value: v.string() })),
                  ),
                }),
                v.null(),
              ]),
            ),
          }),
        ),
      ),
      status: v.picklist(['PUBLISHED', 'ARCHIVED']),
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
  .input(v.object({ projectId: v.string(), flowVersionId: v.string(), stepName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SampleData = os
  .route({
    method: 'GET',
    path: '/v1/sample-data',
    tags: ['sample-data'],
    successDescription: 'Default Response',
  })
  .input(
    v.object({
      flowId: v.string(),
      flowVersionId: v.string(),
      stepName: v.string(),
      projectId: v.string(),
      type: v.picklist(['INPUT', 'OUTPUT']),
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
    v.object({
      flowId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'FAILED',
              'QUOTA_EXCEEDED',
              'INTERNAL_ERROR',
              'PAUSED',
              'QUEUED',
              'RUNNING',
              'SUCCEEDED',
              'MEMORY_LIMIT_EXCEEDED',
              'TIMEOUT',
              'CANCELED',
              'LOG_SIZE_EXCEEDED',
            ]),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      cursor: v.optional(v.string()),
      createdAfter: v.optional(v.string()),
      createdBefore: v.optional(v.string()),
      projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      failedStepName: v.optional(v.string()),
      flowRunIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))),
        ),
      ),
      includeArchived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .output(
    v.strictObject({
      data: v.array(
        v.strictObject({
          id: v.string(),
          created: v.string(),
          updated: v.string(),
          projectId: v.string(),
          flowId: v.string(),
          parentRunId: v.optional(v.string()),
          failParentOnFailure: v.boolean(),
          triggeredBy: v.optional(v.string()),
          tags: v.optional(v.array(v.string())),
          flowVersionId: v.string(),
          flowVersion: v.optional(v.partial(v.strictObject({ displayName: v.string() }))),
          logsFileId: v.optional(v.union([v.string(), v.null()])),
          status: v.picklist([
            'FAILED',
            'QUOTA_EXCEEDED',
            'INTERNAL_ERROR',
            'PAUSED',
            'QUEUED',
            'RUNNING',
            'SUCCEEDED',
            'MEMORY_LIMIT_EXCEEDED',
            'TIMEOUT',
            'CANCELED',
            'LOG_SIZE_EXCEEDED',
          ]),
          startTime: v.optional(v.union([v.string(), v.null()])),
          finishTime: v.optional(v.union([v.string(), v.null()])),
          environment: v.picklist(['PRODUCTION', 'TESTING']),
          failedStep: v.optional(v.strictObject({ name: v.string(), displayName: v.string() })),
          stepNameToTest: v.optional(v.string()),
          archivedAt: v.optional(v.union([v.string(), v.null()])),
          stepsCount: v.optional(v.number()),
        }),
      ),
      next: v.optional(v.union([v.string(), v.null()])),
      previous: v.optional(v.union([v.string(), v.null()])),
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
    v.object({
      projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      createdAfter: v.optional(v.string()),
      createdBefore: v.optional(v.string()),
    }),
  )
  .output(
    v.strictObject({
      data: v.array(
        v.strictObject({
          status: v.picklist([
            'FAILED',
            'QUOTA_EXCEEDED',
            'INTERNAL_ERROR',
            'PAUSED',
            'QUEUED',
            'RUNNING',
            'SUCCEEDED',
            'MEMORY_LIMIT_EXCEEDED',
            'TIMEOUT',
            'CANCELED',
            'LOG_SIZE_EXCEEDED',
          ]),
          count: v.number(),
        }),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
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
    v.object({
      projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      flowRunIds: v.optional(v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)))),
      excludeFlowRunIds: v.optional(v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)))),
      status: v.optional(v.array(v.union([v.literal('PAUSED'), v.literal('QUEUED')]))),
      flowId: v.optional(v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)))),
      createdAfter: v.optional(v.string()),
      createdBefore: v.optional(v.string()),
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
    v.object({
      cursor: v.optional(v.string()),
      projectId: v.string(),
      scope: v.optional(v.picklist(['PROJECT', 'PLATFORM'])),
      pieceName: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      displayName: v.optional(v.string()),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['ACTIVE', 'MISSING', 'ERROR'])),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      data: v.array(AppConnectionSchema),
      next: v.optional(v.union([v.string(), v.null()])),
      previous: v.optional(v.union([v.string(), v.null()])),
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
    v.union([
      v.pipe(
        v.object({
          externalId: v.string(),
          displayName: v.string(),
          pieceName: v.string(),
          projectId: v.string(),
          metadata: v.optional(v.record(v.string(), v.any())),
          pieceVersion: v.optional(v.string()),
          type: v.literal('SECRET_TEXT'),
          value: v.object({
            type: v.literal('SECRET_TEXT'),
            secret_text: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        }),
        v.description('Secret Text'),
      ),
      v.pipe(
        v.object({
          externalId: v.string(),
          displayName: v.string(),
          pieceName: v.string(),
          projectId: v.string(),
          metadata: v.optional(v.record(v.string(), v.any())),
          pieceVersion: v.optional(v.string()),
          type: v.literal('OAUTH2'),
          value: v.object({
            client_id: v.pipe(v.string(), v.minCodePoints(1)),
            code: v.pipe(v.string(), v.minCodePoints(1)),
            code_challenge: v.optional(v.string()),
            scope: v.string(),
            authorization_method: v.optional(v.picklist(['HEADER', 'BODY'])),
            client_secret: v.pipe(v.string(), v.minCodePoints(1)),
            grant_type: v.optional(v.picklist(['authorization_code', 'client_credentials'])),
            props: v.optional(v.record(v.string(), v.any())),
            redirect_url: v.pipe(v.string(), v.minCodePoints(1)),
            type: v.literal('OAUTH2'),
          }),
        }),
        v.description('OAuth2'),
      ),
      v.pipe(
        v.object({
          externalId: v.string(),
          displayName: v.string(),
          pieceName: v.string(),
          projectId: v.string(),
          metadata: v.optional(v.record(v.string(), v.any())),
          pieceVersion: v.optional(v.string()),
          type: v.literal('CLOUD_OAUTH2'),
          value: v.object({
            client_id: v.pipe(v.string(), v.minCodePoints(1)),
            code: v.pipe(v.string(), v.minCodePoints(1)),
            code_challenge: v.optional(v.string()),
            scope: v.string(),
            authorization_method: v.optional(v.picklist(['HEADER', 'BODY'])),
            props: v.optional(v.record(v.string(), v.any())),
            type: v.literal('CLOUD_OAUTH2'),
          }),
        }),
        v.description('Cloud OAuth2'),
      ),
      v.pipe(
        v.object({
          externalId: v.string(),
          displayName: v.string(),
          pieceName: v.string(),
          projectId: v.string(),
          metadata: v.optional(v.record(v.string(), v.any())),
          pieceVersion: v.optional(v.string()),
          type: v.literal('PLATFORM_OAUTH2'),
          value: v.object({
            client_id: v.pipe(v.string(), v.minCodePoints(1)),
            code: v.pipe(v.string(), v.minCodePoints(1)),
            code_challenge: v.optional(v.string()),
            scope: v.string(),
            authorization_method: v.optional(v.picklist(['HEADER', 'BODY'])),
            props: v.optional(v.record(v.string(), v.any())),
            type: v.literal('PLATFORM_OAUTH2'),
            redirect_url: v.pipe(v.string(), v.minCodePoints(1)),
          }),
        }),
        v.description('Platform OAuth2'),
      ),
      v.pipe(
        v.object({
          externalId: v.string(),
          displayName: v.string(),
          pieceName: v.string(),
          projectId: v.string(),
          metadata: v.optional(v.record(v.string(), v.any())),
          pieceVersion: v.optional(v.string()),
          type: v.literal('BASIC_AUTH'),
          value: v.object({
            username: v.pipe(v.string(), v.minCodePoints(1)),
            password: v.pipe(v.string(), v.minCodePoints(1)),
            type: v.literal('BASIC_AUTH'),
          }),
        }),
        v.description('Basic Auth'),
      ),
      v.pipe(
        v.object({
          externalId: v.string(),
          displayName: v.string(),
          pieceName: v.string(),
          projectId: v.string(),
          metadata: v.optional(v.record(v.string(), v.any())),
          pieceVersion: v.optional(v.string()),
          type: v.literal('CUSTOM_AUTH'),
          value: v.object({ type: v.literal('CUSTOM_AUTH'), props: v.record(v.string(), v.any()) }),
        }),
        v.description('Custom Auth'),
      ),
      v.pipe(
        v.object({
          externalId: v.string(),
          displayName: v.string(),
          pieceName: v.string(),
          projectId: v.string(),
          metadata: v.optional(v.record(v.string(), v.any())),
          pieceVersion: v.optional(v.string()),
          type: v.literal('NO_AUTH'),
          value: v.object({ type: v.literal('NO_AUTH') }),
        }),
        v.description('No Auth'),
      ),
      v.pipe(
        v.object({
          externalId: v.string(),
          displayName: v.string(),
          pieceName: v.string(),
          projectId: v.string(),
          metadata: v.optional(v.record(v.string(), v.any())),
          pieceVersion: v.optional(v.string()),
          type: v.literal('PLACEHOLDER'),
        }),
        v.description('Placeholder'),
      ),
    ]),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      metadata: v.optional(v.record(v.string(), v.any())),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
  .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppConnectionsOwners = os
  .route({
    method: 'GET',
    path: '/v1/app-connections/owners',
    tags: ['app-connections'],
    description: 'List app connection owners',
    successDescription: 'Default Response',
  })
  .input(v.object({ projectId: v.string() }))
  .output(
    v.strictObject({
      data: v.array(
        v.strictObject({ firstName: v.string(), lastName: v.string(), email: v.string() }),
      ),
      next: v.optional(v.union([v.string(), v.null()])),
      previous: v.optional(v.union([v.string(), v.null()])),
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
    v.object({
      sourceAppConnectionId: v.string(),
      targetAppConnectionId: v.string(),
      projectId: v.string(),
    }),
  )
  .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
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
    v.object({
      pieceName: v.string(),
      pieceVersion: v.optional(v.string()),
      projectId: v.optional(v.string()),
      clientId: v.string(),
      redirectUrl: v.string(),
      props: v.optional(v.record(v.string(), v.any())),
    }),
  )
  .output(v.strictObject({ authorizationUrl: v.string(), codeVerifier: v.optional(v.string()) }))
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
    v.object({
      projectId: v.string(),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      name: v.optional(v.string()),
    }),
  )
  .output(
    v.strictObject({
      data: v.array(VariableSchema),
      next: v.optional(v.union([v.string(), v.null()])),
      previous: v.optional(v.union([v.string(), v.null()])),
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
    v.object({
      projectId: v.string(),
      name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      value: v.pipe(v.string(), v.minCodePoints(1)),
      metadata: v.optional(v.record(v.string(), v.any())),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      value: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      metadata: v.optional(v.record(v.string(), v.any())),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
  .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PlatformsId = os
  .route({
    method: 'GET',
    path: '/v1/platforms/{id}',
    tags: ['platforms'],
    description: 'Get a platform by id',
    successDescription: 'Default Response',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
  .output(
    v.strictObject({
      federatedAuthProviders: v.optional(
        v.union([
          v.partial(v.strictObject({ saml: v.union([v.partial(v.strictObject({})), v.null()]) })),
          v.null(),
        ]),
      ),
      plan: v.strictObject({
        plan: v.optional(v.union([v.string(), v.null()])),
        includedAiCredits: v.number(),
        lastFreeAiCreditsRenewalDate: v.optional(v.union([v.string(), v.null()])),
        tablesEnabled: v.boolean(),
        eventStreamingEnabled: v.boolean(),
        aiCreditsAutoTopUpState: v.picklist(['enabled', 'disabled']),
        aiCreditsAutoTopUpThreshold: v.optional(v.union([v.number(), v.null()])),
        aiCreditsAutoTopUpCreditsToAdd: v.optional(v.union([v.number(), v.null()])),
        maxAutoTopUpCreditsMonthly: v.optional(v.union([v.number(), v.null()])),
        environmentsEnabled: v.boolean(),
        analyticsEnabled: v.boolean(),
        showPoweredBy: v.boolean(),
        auditLogEnabled: v.boolean(),
        embeddingEnabled: v.boolean(),
        agentsEnabled: v.boolean(),
        aiProvidersEnabled: v.boolean(),
        chatEnabled: v.boolean(),
        managePiecesEnabled: v.boolean(),
        manageTemplatesEnabled: v.boolean(),
        customAppearanceEnabled: v.boolean(),
        teamProjectsLimit: v.picklist(['NONE', 'ONE', 'UNLIMITED']),
        projectRolesEnabled: v.boolean(),
        globalConnectionsEnabled: v.boolean(),
        customRolesEnabled: v.boolean(),
        apiKeysEnabled: v.boolean(),
        ssoEnabled: v.boolean(),
        secretManagersEnabled: v.boolean(),
        scimEnabled: v.boolean(),
        licenseKey: v.optional(v.union([v.string(), v.null()])),
        licenseExpiresAt: v.optional(v.union([v.string(), v.null()])),
        stripeCustomerId: v.optional(v.union([v.string(), v.null()])),
        stripeSubscriptionId: v.optional(v.union([v.string(), v.null()])),
        stripeSubscriptionStatus: v.optional(v.union([v.string(), v.null()])),
        stripeSubscriptionStartDate: v.optional(v.union([v.number(), v.null()])),
        stripeSubscriptionEndDate: v.optional(v.union([v.number(), v.null()])),
        stripeSubscriptionCancelDate: v.optional(v.union([v.number(), v.null()])),
        projectsLimit: v.optional(v.union([v.number(), v.null()])),
        activeFlowsLimit: v.optional(v.union([v.number(), v.null()])),
        dedicatedWorkers: v.optional(
          v.union([v.strictObject({ trustedEnvironment: v.boolean() }), v.null()]),
        ),
        canary: v.boolean(),
        customDomainsEnabled: v.boolean(),
        workerGroupId: v.optional(v.union([v.string(), v.null()])),
      }),
      usage: v.optional(
        v.strictObject({
          totalAiCreditsUsed: v.number(),
          totalAiCreditsUsedThisMonth: v.number(),
          aiCreditsRemaining: v.number(),
          aiCreditsLimit: v.number(),
          activeFlows: v.number(),
        }),
      ),
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      ownerId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      name: v.string(),
      primaryColor: v.string(),
      logoIconUrl: v.string(),
      fullLogoUrl: v.string(),
      favIconUrl: v.string(),
      filteredPieceNames: v.array(v.string()),
      filteredPieceBehavior: v.picklist(['ALLOWED', 'BLOCKED']),
      cloudAuthEnabled: v.boolean(),
      googleAuthEnabled: v.boolean(),
      enforceAllowedAuthDomains: v.boolean(),
      allowedAuthDomains: v.array(v.string()),
      allowedEmbedOrigins: v.array(v.string()),
      ssoDomain: v.optional(v.union([v.string(), v.null()])),
      ssoDomainVerification: v.optional(
        v.union([
          v.strictObject({
            status: v.picklist(['PENDING_VERIFICATION', 'VERIFIED']),
            record: v.strictObject({ type: v.literal('TXT'), name: v.string(), value: v.string() }),
            createdAt: v.string(),
          }),
          v.null(),
        ]),
      ),
      emailAuthEnabled: v.boolean(),
      pinnedPieces: v.array(v.string()),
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
  .input(v.object({ projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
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
    v.object({
      projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      disabledTools: v.optional(v.array(v.string())),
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
  .input(v.object({ projectId: v.string() }))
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
  .input(v.partial(v.object({ disabledTools: v.array(v.string()) })))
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
  .input(v.object({ authRequestId: v.string(), projectId: v.optional(v.string()) }))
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
    v.object({
      projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      type: v.literal('MCP'),
      toolName: v.pipe(v.string(), v.minCodePoints(1)),
      serverUrl: v.pipe(v.string(), v.url()),
      protocol: v.picklist(['sse', 'streamable-http', 'http']),
      auth: v.union([
        v.object({ type: v.literal('none') }),
        v.object({ type: v.literal('access_token'), accessToken: v.string() }),
        v.object({ type: v.literal('api_key'), apiKey: v.string(), apiKeyHeader: v.string() }),
        v.object({ type: v.literal('headers'), headers: v.record(v.string(), v.string()) }),
      ]),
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
    v.object({
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      externalId: v.optional(v.string()),
    }),
  )
  .output(
    v.strictObject({
      data: v.array(UserSchema),
      next: v.optional(v.union([v.string(), v.null()])),
      previous: v.optional(v.union([v.string(), v.null()])),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
  .output(
    v.strictObject({
      id: v.string(),
      email: v.string(),
      firstName: v.string(),
      status: v.picklist(['ACTIVE', 'INACTIVE']),
      externalId: v.optional(v.union([v.string(), v.null()])),
      platformId: v.optional(v.union([v.string(), v.null()])),
      platformRole: v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']),
      lastName: v.string(),
      created: v.string(),
      updated: v.string(),
      lastActiveDate: v.optional(v.union([v.string(), v.null()])),
      imageUrl: v.optional(v.union([v.string(), v.null()])),
      badges: v.array(v.strictObject({ name: v.string(), created: v.string() })),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      status: v.optional(v.picklist(['ACTIVE', 'INACTIVE'])),
      platformRole: v.optional(v.picklist(['ADMIN', 'MEMBER', 'OPERATOR'])),
      externalId: v.optional(v.string()),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
  .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UserInvitations = os
  .route({
    method: 'GET',
    path: '/v1/user-invitations',
    tags: ['user-invitations'],
    successDescription: 'Default Response',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      cursor: v.optional(v.string()),
      type: v.picklist(['PLATFORM', 'PROJECT']),
      projectId: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      ),
      status: v.optional(v.picklist(['PENDING', 'ACCEPTED'])),
    }),
  )
  .output(
    v.strictObject({
      data: v.array(UserInvitationSchema),
      next: v.optional(v.union([v.string(), v.null()])),
      previous: v.optional(v.union([v.string(), v.null()])),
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
    v.union([
      v.object({
        type: v.literal('PROJECT'),
        email: v.string(),
        projectId: v.string(),
        projectRole: v.string(),
      }),
      v.object({
        type: v.literal('PLATFORM'),
        email: v.string(),
        platformRole: v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']),
      }),
    ]),
  )
  .output(
    v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      email: v.string(),
      status: v.picklist(['PENDING', 'ACCEPTED']),
      type: v.picklist(['PLATFORM', 'PROJECT']),
      platformId: v.string(),
      platformRole: v.optional(v.union([v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']), v.null()])),
      projectId: v.optional(v.union([v.string(), v.null()])),
      projectRoleId: v.optional(v.union([v.string(), v.null()])),
      projectRole: v.optional(
        v.union([
          v.strictObject({
            id: v.string(),
            created: v.string(),
            updated: v.string(),
            name: v.string(),
            permissions: v.array(v.string()),
            platformId: v.optional(v.union([v.string(), v.null()])),
            type: v.string(),
            userCount: v.optional(v.number()),
          }),
          v.null(),
        ]),
      ),
      link: v.optional(v.string()),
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
  .input(v.object({ id: v.string() }))
  .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkerMachinesQueueMetrics = os
  .route({
    method: 'GET',
    path: '/v1/worker-machines/queue-metrics',
    tags: ['worker-machines'],
    successDescription: 'Default Response',
  })
  .output(
    v.strictObject({
      queues: v.array(
        v.strictObject({ name: v.string(), waiting: v.number(), active: v.number() }),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
  .output(
    v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      name: v.string(),
      folderId: v.optional(v.union([v.string(), v.null()])),
      projectId: v.string(),
      externalId: v.string(),
      status: v.optional(v.union([v.picklist(['ENABLED', 'DISABLED']), v.null()])),
      trigger: v.optional(v.union([v.picklist(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']), v.null()])),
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
    v.object({
      id: v.string(),
      name: v.optional(v.string()),
      trigger: v.optional(v.picklist(['ON_NEW_RECORD', 'ON_UPDATE_RECORD'])),
      status: v.optional(v.picklist(['ENABLED', 'DISABLED'])),
      folderId: v.optional(v.union([v.string(), v.null()])),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
  .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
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
    v.object({
      projectId: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      cursor: v.optional(v.string()),
      name: v.optional(v.string()),
      externalIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      folderId: v.optional(v.string()),
    }),
  )
  .output(
    v.strictObject({
      data: v.array(
        v.strictObject({
          id: v.string(),
          created: v.string(),
          updated: v.string(),
          name: v.string(),
          folderId: v.optional(v.union([v.string(), v.null()])),
          projectId: v.string(),
          externalId: v.string(),
          status: v.optional(v.union([v.picklist(['ENABLED', 'DISABLED']), v.null()])),
          trigger: v.optional(
            v.union([v.picklist(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']), v.null()]),
          ),
        }),
      ),
      next: v.optional(v.union([v.string(), v.null()])),
      previous: v.optional(v.union([v.string(), v.null()])),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
  .output(
    v.strictObject({
      name: v.string(),
      type: v.picklist(['OFFICIAL', 'SHARED', 'CUSTOM']),
      summary: v.string(),
      description: v.string(),
      tags: v.array(
        v.strictObject({
          title: v.string(),
          color: v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
          icon: v.optional(v.string()),
        }),
      ),
      blogUrl: v.optional(v.union([v.string(), v.null()])),
      metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
      author: v.string(),
      categories: v.array(v.string()),
      pieces: v.array(v.string()),
      flows: v.optional(
        v.array(
          v.strictObject({
            displayName: v.string(),
            trigger: v.union([
              v.strictObject({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                nextAction: v.optional(v.any()),
                lastUpdatedDate: v.string(),
                type: v.literal('PIECE_TRIGGER'),
                settings: v.strictObject({
                  sampleData: v.optional(
                    v.partial(
                      v.strictObject({
                        sampleDataFileId: v.string(),
                        sampleDataInputFileId: v.string(),
                        lastTestDate: v.string(),
                      }),
                    ),
                  ),
                  propertySettings: v.record(
                    v.string(),
                    v.strictObject({
                      type: v.picklist(['MANUAL', 'DYNAMIC']),
                      schema: v.optional(v.any()),
                    }),
                  ),
                  customLogoUrl: v.optional(v.string()),
                  pieceName: v.string(),
                  pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
                  triggerName: v.optional(v.string()),
                  input: v.record(v.string(), v.any()),
                }),
              }),
              v.strictObject({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                nextAction: v.optional(v.any()),
                lastUpdatedDate: v.string(),
                type: v.literal('EMPTY'),
                settings: v.any(),
              }),
            ]),
            valid: v.boolean(),
            schemaVersion: v.optional(v.union([v.string(), v.null()])),
            description: v.optional(v.string()),
            notes: v.optional(
              v.array(
                v.strictObject({
                  id: v.string(),
                  content: v.string(),
                  ownerId: v.optional(v.union([v.string(), v.null()])),
                  color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                  position: v.strictObject({ x: v.number(), y: v.number() }),
                  size: v.strictObject({ width: v.number(), height: v.number() }),
                  createdAt: v.string(),
                  updatedAt: v.string(),
                }),
              ),
            ),
          }),
        ),
      ),
      tables: v.optional(
        v.array(
          v.strictObject({
            name: v.string(),
            externalId: v.string(),
            fields: v.array(
              v.strictObject({
                name: v.string(),
                type: v.string(),
                data: v.optional(
                  v.union([
                    v.strictObject({ options: v.array(v.strictObject({ value: v.string() })) }),
                    v.null(),
                  ]),
                ),
                externalId: v.string(),
              }),
            ),
            status: v.optional(v.union([v.string(), v.null()])),
            trigger: v.optional(v.union([v.string(), v.null()])),
            data: v.optional(
              v.union([
                v.strictObject({
                  type: v.literal('CSV'),
                  rows: v.array(
                    v.array(v.strictObject({ fieldId: v.string(), value: v.string() })),
                  ),
                }),
                v.null(),
              ]),
            ),
          }),
        ),
      ),
      status: v.picklist(['PUBLISHED', 'ARCHIVED']),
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
  .input(v.object({ projectId: v.string(), folderId: v.optional(v.string()) }))
  .output(v.number())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TablesIdExport = os
  .route({
    method: 'GET',
    path: '/v1/tables/{id}/export',
    tags: ['tables'],
    description: 'Export a table',
    successDescription: 'Default Response',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.strictObject({
      fields: v.array(v.strictObject({ id: v.string(), name: v.string() })),
      rows: v.array(v.record(v.string(), v.string())),
      name: v.string(),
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
    v.object({
      id: v.string(),
      events: v.array(v.picklist(['RECORD_CREATED', 'RECORD_UPDATED', 'RECORD_DELETED'])),
      webhookUrl: v.string(),
      flowId: v.string(),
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
  .input(v.object({ id: v.string(), webhookId: v.string() }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
  .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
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
    v.object({
      id: v.string(),
      cells: v.optional(
        v.array(v.object({ fieldId: v.string(), value: v.union([v.string(), v.null()]) })),
      ),
      tableId: v.string(),
      agentUpdate: v.optional(v.boolean()),
    }),
  )
  .output(
    v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      tableId: v.string(),
      projectId: v.string(),
      cells: v.record(
        v.string(),
        v.strictObject({
          updated: v.string(),
          created: v.string(),
          value: v.any(),
          fieldName: v.string(),
        }),
      ),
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
    v.object({
      tableId: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      cursor: v.optional(v.string()),
      filters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.object({ fieldId: v.string(), operator: v.literal('eq'), value: v.string() }),
              v.object({ fieldId: v.string(), operator: v.literal('neq'), value: v.string() }),
              v.object({ fieldId: v.string(), operator: v.literal('gt'), value: v.string() }),
              v.object({ fieldId: v.string(), operator: v.literal('gte'), value: v.string() }),
              v.object({ fieldId: v.string(), operator: v.literal('lt'), value: v.string() }),
              v.object({ fieldId: v.string(), operator: v.literal('lte'), value: v.string() }),
              v.object({ fieldId: v.string(), operator: v.literal('co'), value: v.string() }),
              v.object({ fieldId: v.string(), operator: v.literal('exists') }),
              v.object({ fieldId: v.string(), operator: v.literal('not_exists') }),
            ]),
          ),
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      data: v.array(
        v.strictObject({
          id: v.string(),
          created: v.string(),
          updated: v.string(),
          tableId: v.string(),
          projectId: v.string(),
          cells: v.record(
            v.string(),
            v.strictObject({
              updated: v.string(),
              created: v.string(),
              value: v.any(),
              fieldName: v.string(),
            }),
          ),
        }),
      ),
      next: v.optional(v.union([v.string(), v.null()])),
      previous: v.optional(v.union([v.string(), v.null()])),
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
  .input(v.object({ tableId: v.string(), ids: v.array(v.string()) }))
  .output(
    v.array(
      v.strictObject({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        tableId: v.string(),
        projectId: v.string(),
        cells: v.record(
          v.string(),
          v.strictObject({
            updated: v.string(),
            created: v.string(),
            value: v.any(),
            fieldName: v.string(),
          }),
        ),
      }),
    ),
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
  .input(v.object({ projectId: v.string() }))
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
  .input(v.object({ fileId: v.string(), displayName: v.string() }))
  .output(v.strictObject({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1KnowledgeBaseFilesUpload = os
  .route({
    method: 'POST',
    path: '/v1/knowledge-base/files/upload',
    tags: ['knowledge-base'],
    description: 'Upload a file and create a knowledge base file record',
    successDescription: 'Default Response',
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1KnowledgeBaseFilesId = os
  .route({
    method: 'DELETE',
    path: '/v1/knowledge-base/files/{id}',
    tags: ['knowledge-base'],
    description: 'Delete a knowledge base file and all its chunks',
    successDescription: 'Default Response',
  })
  .input(v.object({ id: v.string(), projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1KnowledgeBaseFilesIdChunksCount = os
  .route({
    method: 'GET',
    path: '/v1/knowledge-base/files/{id}/chunks/count',
    tags: ['knowledge-base'],
    description: 'Get the number of chunks for a knowledge base file',
    successDescription: 'Default Response',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1KnowledgeBaseFilesIdExtractChunks = os
  .route({
    method: 'POST',
    path: '/v1/knowledge-base/files/{id}/extract-chunks',
    tags: ['knowledge-base'],
    description: 'Extract text chunks from a knowledge base file',
    successDescription: 'Default Response',
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      chunks: v.array(
        v.partial(
          v.object({
            id: v.string(),
            content: v.string(),
            embedding: v.pipe(v.array(v.number()), v.length(768)),
            chunkIndex: v.number(),
            metadata: v.record(v.string(), v.any()),
          }),
        ),
      ),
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
  .input(v.object({ id: v.string(), embedded: v.optional(v.picklist(['true', 'false'])) }))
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
    v.object({
      knowledgeBaseFileIds: v.array(v.string()),
      queryEmbedding: v.pipe(v.array(v.number()), v.length(768)),
      limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 5),
      similarityThreshold: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      name: v.optional(v.string()),
      summary: v.optional(v.string()),
      description: v.optional(v.string()),
      tags: v.optional(
        v.array(
          v.object({
            title: v.string(),
            color: v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
            icon: v.optional(v.string()),
          }),
        ),
      ),
      blogUrl: v.optional(v.string()),
      metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
      status: v.optional(v.picklist(['PUBLISHED', 'ARCHIVED'])),
      categories: v.optional(v.array(v.string())),
      flows: v.optional(
        v.array(
          v.object({
            displayName: v.string(),
            trigger: v.union([
              v.object({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                nextAction: v.optional(v.any()),
                lastUpdatedDate: v.string(),
                type: v.literal('PIECE_TRIGGER'),
                settings: v.object({
                  sampleData: v.optional(
                    v.partial(
                      v.object({
                        sampleDataFileId: v.string(),
                        sampleDataInputFileId: v.string(),
                        lastTestDate: v.string(),
                      }),
                    ),
                  ),
                  propertySettings: v.record(
                    v.string(),
                    v.object({
                      type: v.picklist(['MANUAL', 'DYNAMIC']),
                      schema: v.optional(v.any()),
                    }),
                  ),
                  customLogoUrl: v.optional(v.string()),
                  pieceName: v.string(),
                  pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
                  triggerName: v.optional(v.string()),
                  input: v.record(v.string(), v.any()),
                }),
              }),
              v.object({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                nextAction: v.optional(v.any()),
                lastUpdatedDate: v.string(),
                type: v.literal('EMPTY'),
                settings: v.any(),
              }),
            ]),
            valid: v.boolean(),
            schemaVersion: v.optional(v.union([v.string(), v.null()])),
            description: v.optional(v.string()),
            notes: v.optional(
              v.array(
                v.object({
                  id: v.string(),
                  content: v.string(),
                  ownerId: v.optional(v.union([v.string(), v.null()])),
                  color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                  position: v.object({ x: v.number(), y: v.number() }),
                  size: v.object({ width: v.number(), height: v.number() }),
                  createdAt: v.string(),
                  updatedAt: v.string(),
                }),
              ),
            ),
          }),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      type: v.optional(v.picklist(['OFFICIAL', 'SHARED', 'CUSTOM'])),
      pieces: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      search: v.optional(v.string()),
      category: v.optional(v.string()),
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
    v.object({
      name: v.string(),
      summary: v.string(),
      description: v.string(),
      tags: v.optional(
        v.array(
          v.object({
            title: v.string(),
            color: v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
            icon: v.optional(v.string()),
          }),
        ),
      ),
      blogUrl: v.optional(v.string()),
      metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
      author: v.string(),
      categories: v.array(v.string()),
      type: v.picklist(['OFFICIAL', 'SHARED', 'CUSTOM']),
      flows: v.optional(
        v.array(
          v.object({
            displayName: v.string(),
            trigger: v.union([
              v.object({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                nextAction: v.optional(v.any()),
                lastUpdatedDate: v.string(),
                type: v.literal('PIECE_TRIGGER'),
                settings: v.object({
                  sampleData: v.optional(
                    v.partial(
                      v.object({
                        sampleDataFileId: v.string(),
                        sampleDataInputFileId: v.string(),
                        lastTestDate: v.string(),
                      }),
                    ),
                  ),
                  propertySettings: v.record(
                    v.string(),
                    v.object({
                      type: v.picklist(['MANUAL', 'DYNAMIC']),
                      schema: v.optional(v.any()),
                    }),
                  ),
                  customLogoUrl: v.optional(v.string()),
                  pieceName: v.string(),
                  pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
                  triggerName: v.optional(v.string()),
                  input: v.record(v.string(), v.any()),
                }),
              }),
              v.object({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                nextAction: v.optional(v.any()),
                lastUpdatedDate: v.string(),
                type: v.literal('EMPTY'),
                settings: v.any(),
              }),
            ]),
            valid: v.boolean(),
            schemaVersion: v.optional(v.union([v.string(), v.null()])),
            description: v.optional(v.string()),
            notes: v.optional(
              v.array(
                v.object({
                  id: v.string(),
                  content: v.string(),
                  ownerId: v.optional(v.union([v.string(), v.null()])),
                  color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                  position: v.object({ x: v.number(), y: v.number() }),
                  size: v.object({ width: v.number(), height: v.number() }),
                  createdAt: v.string(),
                  updatedAt: v.string(),
                }),
              ),
            ),
          }),
        ),
      ),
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
    v.object({
      externalId: v.optional(v.string()),
      externalUserId: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      cursor: v.optional(v.string()),
      displayName: v.optional(v.string()),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['TEAM', 'PERSONAL'])),
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      data: v.array(ProjectSchema),
      next: v.optional(v.union([v.string(), v.null()])),
      previous: v.optional(v.union([v.string(), v.null()])),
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
    v.object({
      displayName: v.pipe(v.string(), v.regex(/^[^.\/]+$/)),
      externalId: v.optional(v.union([v.string(), v.null()])),
      metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
      maxConcurrentJobs: v.optional(v.union([v.number(), v.null()])),
      globalConnectionExternalIds: v.optional(v.array(v.string())),
      alertReceiverEmail: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.email(),
            v.regex(
              /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
            ),
          ),
          v.null(),
        ]),
      ),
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
    v.object({
      id: v.string(),
      releasesEnabled: v.optional(v.boolean()),
      displayName: v.optional(v.pipe(v.string(), v.regex(/^[^.\/]+$/))),
      externalId: v.optional(v.string()),
      metadata: v.optional(v.record(v.string(), v.any())),
      icon: v.optional(
        v.object({
          color: v.picklist([
            'RED',
            'BLUE',
            'YELLOW',
            'PURPLE',
            'GREEN',
            'PINK',
            'VIOLET',
            'ORANGE',
            'DARK_GREEN',
            'CYAN',
            'LAVENDER',
            'DEEP_ORANGE',
          ]),
        }),
      ),
      plan: v.optional(
        v.partial(
          v.object({
            pieces: v.array(v.string()),
            piecesFilterType: v.picklist(['NONE', 'ALLOWED']),
          }),
        ),
      ),
      globalConnectionExternalIds: v.optional(v.array(v.string())),
      maxConcurrentJobs: v.optional(
        v.union([
          v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
          v.null(),
        ]),
      ),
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectMembers = os
  .route({
    method: 'GET',
    path: '/v1/project-members',
    tags: ['project-members'],
    successDescription: 'Default Response',
  })
  .input(
    v.object({
      projectId: v.string(),
      projectRoleId: v.optional(v.string()),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      data: v.array(
        v.strictObject({
          id: v.string(),
          created: v.string(),
          updated: v.string(),
          platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
          userId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
          projectId: v.string(),
          projectRoleId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
          user: UserSchema,
          projectRole: v.strictObject({
            id: v.string(),
            created: v.string(),
            updated: v.string(),
            name: v.string(),
            permissions: v.array(v.string()),
            platformId: v.optional(v.union([v.string(), v.null()])),
            type: v.string(),
            userCount: v.optional(v.number()),
          }),
          project: v.strictObject({ id: v.string(), displayName: v.string() }),
        }),
      ),
      next: v.optional(v.union([v.string(), v.null()])),
      previous: v.optional(v.union([v.string(), v.null()])),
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
  .input(v.object({ id: v.string() }))
  .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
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
    v.union([
      v.pipe(
        v.object({
          packageType: v.literal('ARCHIVE'),
          scope: v.literal('PLATFORM'),
          pieceName: v.pipe(v.string(), v.minCodePoints(1)),
          pieceVersion: v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
          pieceArchive: v.object({
            filename: v.string(),
            data: v.any(),
            type: v.literal('file'),
            mimetype: v.optional(v.string()),
          }),
        }),
        v.description('Private Piece'),
      ),
      v.pipe(
        v.object({
          packageType: v.literal('REGISTRY'),
          scope: v.literal('PLATFORM'),
          pieceName: v.pipe(v.string(), v.minCodePoints(1)),
          pieceVersion: v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
        }),
        v.description('NPM Piece'),
      ),
    ]),
  )
  .output(v.partial(v.strictObject({})))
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
    v.object({
      projectId: v.pipe(v.string(), v.minCodePoints(1)),
      remoteUrl: v.pipe(v.string(), v.regex(/^git@[A-Za-z0-9.-]+:[A-Za-z0-9._\/-]+(\.git)?$/)),
      branch: v.pipe(v.string(), v.regex(/^(?!-)[A-Za-z0-9._\/-]{1,255}$/)),
      branchType: v.picklist(['PRODUCTION', 'DEVELOPMENT']),
      sshPrivateKey: v.pipe(v.string(), v.minCodePoints(1)),
      slug: v.pipe(v.string(), v.regex(/^(?!\.{1,2}$)[A-Za-z0-9._-]{1,128}$/)),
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
    v.object({
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      data: v.array(
        v.union([
          v.strictObject({
            id: v.string(),
            created: v.string(),
            updated: v.string(),
            platformId: v.string(),
            events: v.array(
              v.picklist([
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
              ]),
            ),
            url: v.pipe(v.string(), v.url()),
            scope: v.literal('PLATFORM'),
          }),
          v.strictObject({
            id: v.string(),
            created: v.string(),
            updated: v.string(),
            platformId: v.string(),
            events: v.array(
              v.picklist([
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
              ]),
            ),
            url: v.pipe(v.string(), v.url()),
            scope: v.literal('PROJECT'),
            projectId: v.string(),
          }),
        ]),
      ),
      next: v.optional(v.union([v.string(), v.null()])),
      previous: v.optional(v.union([v.string(), v.null()])),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      data: v.array(
        v.strictObject({
          id: v.string(),
          created: v.string(),
          updated: v.string(),
          platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
          userId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
          projectId: v.string(),
          projectRoleId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
          user: UserSchema,
          projectRole: v.strictObject({
            id: v.string(),
            created: v.string(),
            updated: v.string(),
            name: v.string(),
            permissions: v.array(v.string()),
            platformId: v.optional(v.union([v.string(), v.null()])),
            type: v.string(),
            userCount: v.optional(v.number()),
          }),
          project: v.strictObject({ id: v.string(), displayName: v.string() }),
        }),
      ),
      next: v.optional(v.union([v.string(), v.null()])),
      previous: v.optional(v.union([v.string(), v.null()])),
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
    v.union([
      v.object({
        type: v.literal('ROLLBACK'),
        name: v.string(),
        description: v.optional(v.union([v.string(), v.null()])),
        selectedFlowsIds: v.optional(v.union([v.array(v.string()), v.null()])),
        projectId: v.string(),
        projectReleaseId: v.string(),
      }),
      v.object({
        type: v.literal('PROJECT'),
        name: v.string(),
        description: v.optional(v.union([v.string(), v.null()])),
        selectedFlowsIds: v.optional(v.union([v.array(v.string()), v.null()])),
        projectId: v.string(),
        targetProjectId: v.string(),
      }),
      v.object({
        type: v.literal('GIT'),
        name: v.string(),
        description: v.optional(v.union([v.string(), v.null()])),
        selectedFlowsIds: v.optional(v.union([v.array(v.string()), v.null()])),
        projectId: v.string(),
      }),
    ]),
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
    v.object({
      cursor: v.optional(v.string()),
      scope: v.optional(v.picklist(['PROJECT', 'PLATFORM'])),
      pieceName: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      displayName: v.optional(v.string()),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['ACTIVE', 'MISSING', 'ERROR'])),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      data: v.array(AppConnectionSchema),
      next: v.optional(v.union([v.string(), v.null()])),
      previous: v.optional(v.union([v.string(), v.null()])),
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
    v.union([
      v.object({
        displayName: v.string(),
        pieceName: v.string(),
        metadata: v.optional(v.record(v.string(), v.any())),
        pieceVersion: v.optional(v.string()),
        type: v.literal('SECRET_TEXT'),
        value: v.object({
          type: v.literal('SECRET_TEXT'),
          secret_text: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        scope: v.literal('PLATFORM'),
        projectIds: v.array(v.string()),
        externalId: v.optional(v.string()),
        preSelectForNewProjects: v.optional(v.boolean()),
      }),
      v.object({
        displayName: v.string(),
        pieceName: v.string(),
        metadata: v.optional(v.record(v.string(), v.any())),
        pieceVersion: v.optional(v.string()),
        type: v.literal('OAUTH2'),
        value: v.object({
          client_id: v.pipe(v.string(), v.minCodePoints(1)),
          code: v.pipe(v.string(), v.minCodePoints(1)),
          code_challenge: v.optional(v.string()),
          scope: v.string(),
          authorization_method: v.optional(v.picklist(['HEADER', 'BODY'])),
          client_secret: v.pipe(v.string(), v.minCodePoints(1)),
          grant_type: v.optional(v.picklist(['authorization_code', 'client_credentials'])),
          props: v.optional(v.record(v.string(), v.any())),
          redirect_url: v.pipe(v.string(), v.minCodePoints(1)),
          type: v.literal('OAUTH2'),
        }),
        scope: v.literal('PLATFORM'),
        projectIds: v.array(v.string()),
        externalId: v.optional(v.string()),
        preSelectForNewProjects: v.optional(v.boolean()),
      }),
      v.object({
        displayName: v.string(),
        pieceName: v.string(),
        metadata: v.optional(v.record(v.string(), v.any())),
        pieceVersion: v.optional(v.string()),
        type: v.literal('CLOUD_OAUTH2'),
        value: v.object({
          client_id: v.pipe(v.string(), v.minCodePoints(1)),
          code: v.pipe(v.string(), v.minCodePoints(1)),
          code_challenge: v.optional(v.string()),
          scope: v.string(),
          authorization_method: v.optional(v.picklist(['HEADER', 'BODY'])),
          props: v.optional(v.record(v.string(), v.any())),
          type: v.literal('CLOUD_OAUTH2'),
        }),
        scope: v.literal('PLATFORM'),
        projectIds: v.array(v.string()),
        externalId: v.optional(v.string()),
        preSelectForNewProjects: v.optional(v.boolean()),
      }),
      v.object({
        displayName: v.string(),
        pieceName: v.string(),
        metadata: v.optional(v.record(v.string(), v.any())),
        pieceVersion: v.optional(v.string()),
        type: v.literal('PLATFORM_OAUTH2'),
        value: v.object({
          client_id: v.pipe(v.string(), v.minCodePoints(1)),
          code: v.pipe(v.string(), v.minCodePoints(1)),
          code_challenge: v.optional(v.string()),
          scope: v.string(),
          authorization_method: v.optional(v.picklist(['HEADER', 'BODY'])),
          props: v.optional(v.record(v.string(), v.any())),
          type: v.literal('PLATFORM_OAUTH2'),
          redirect_url: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        scope: v.literal('PLATFORM'),
        projectIds: v.array(v.string()),
        externalId: v.optional(v.string()),
        preSelectForNewProjects: v.optional(v.boolean()),
      }),
      v.object({
        displayName: v.string(),
        pieceName: v.string(),
        metadata: v.optional(v.record(v.string(), v.any())),
        pieceVersion: v.optional(v.string()),
        type: v.literal('BASIC_AUTH'),
        value: v.object({
          username: v.pipe(v.string(), v.minCodePoints(1)),
          password: v.pipe(v.string(), v.minCodePoints(1)),
          type: v.literal('BASIC_AUTH'),
        }),
        scope: v.literal('PLATFORM'),
        projectIds: v.array(v.string()),
        externalId: v.optional(v.string()),
        preSelectForNewProjects: v.optional(v.boolean()),
      }),
      v.object({
        displayName: v.string(),
        pieceName: v.string(),
        metadata: v.optional(v.record(v.string(), v.any())),
        pieceVersion: v.optional(v.string()),
        type: v.literal('CUSTOM_AUTH'),
        value: v.object({ type: v.literal('CUSTOM_AUTH'), props: v.record(v.string(), v.any()) }),
        scope: v.literal('PLATFORM'),
        projectIds: v.array(v.string()),
        externalId: v.optional(v.string()),
        preSelectForNewProjects: v.optional(v.boolean()),
      }),
      v.object({
        displayName: v.string(),
        pieceName: v.string(),
        metadata: v.optional(v.record(v.string(), v.any())),
        pieceVersion: v.optional(v.string()),
        type: v.literal('NO_AUTH'),
        value: v.object({ type: v.literal('NO_AUTH') }),
        scope: v.literal('PLATFORM'),
        projectIds: v.array(v.string()),
        externalId: v.optional(v.string()),
        preSelectForNewProjects: v.optional(v.boolean()),
      }),
    ]),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      projectIds: v.optional(v.array(v.string())),
      metadata: v.optional(v.record(v.string(), v.any())),
      preSelectForNewProjects: v.optional(v.boolean()),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
  .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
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
  .output(v.strictObject({ allowedEmbedOrigins: v.array(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AgentsConversations = os
  .route({
    method: 'GET',
    path: '/v1/agents/conversations',
    tags: ['agent'],
    successDescription: 'Default Response',
  })
  .input(
    v.object({
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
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
  .input(
    v.partial(
      v.object({
        title: v.union([v.string(), v.null()]),
        modelName: v.union([v.string(), v.null()]),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AgentsConversationsId = os
  .route({
    method: 'GET',
    path: '/v1/agents/conversations/{id}',
    tags: ['agent'],
    successDescription: 'Default Response',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AgentsConversationsId = os
  .route({
    method: 'POST',
    path: '/v1/agents/conversations/{id}',
    tags: ['agent'],
    successDescription: 'Default Response',
  })
  .input(
    v.object({
      id: v.string(),
      title: v.optional(v.union([v.string(), v.null()])),
      modelName: v.optional(v.union([v.string(), v.null()])),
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AgentsConversationsIdMessages = os
  .route({
    method: 'GET',
    path: '/v1/agents/conversations/{id}/messages',
    tags: ['agent'],
    successDescription: 'Default Response',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AgentsConversationsIdMessages = os
  .route({
    method: 'POST',
    path: '/v1/agents/conversations/{id}/messages',
    tags: ['agent'],
    successDescription: 'Default Response',
  })
  .input(
    v.object({
      id: v.string(),
      content: v.pipe(v.string(), v.maxCodePoints(51200)),
      files: v.optional(
        v.pipe(
          v.array(
            v.object({
              name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              mimeType: v.picklist([
                'image/png',
                'image/jpeg',
                'image/gif',
                'image/webp',
                'text/plain',
                'text/csv',
                'text/markdown',
                'application/json',
                'application/pdf',
              ]),
              data: v.pipe(v.string(), v.maxCodePoints(13981014)),
            }),
          ),
          v.maxLength(10),
        ),
      ),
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
  .input(v.object({ gateId: v.string(), approved: v.boolean() }))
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
    v.partial(
      v.object({
        isProductTelemetryEnabled: v.boolean(),
        isInfraSetupTelemetryEnabled: v.boolean(),
        maxBarrierSignals: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
        aiSpecificModelsVisible: v.boolean(),
        defaultChatModel: v.union([
          v.union([
            v.object({ type: v.literal('tier'), tierId: v.string() }),
            v.object({
              type: v.literal('model'),
              provider: v.picklist([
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
              ]),
              providerConfigId: v.string(),
              modelId: v.string(),
            }),
          ]),
          v.null(),
        ]),
      }),
    ),
  )
  .output(
    v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      platformId: v.string(),
      isProductTelemetryEnabled: v.boolean(),
      isInfraSetupTelemetryEnabled: v.boolean(),
      maxBarrierSignals: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
      aiSpecificModelsVisible: v.boolean(),
      defaultChatModel: v.optional(
        v.union([
          v.union([
            v.strictObject({ type: v.literal('tier'), tierId: v.string() }),
            v.strictObject({
              type: v.literal('model'),
              provider: v.picklist([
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
              ]),
              providerConfigId: v.string(),
              modelId: v.string(),
            }),
          ]),
          v.null(),
        ]),
      ),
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
    v.array(
      v.object({
        id: v.string(),
        name: v.string(),
        provider: v.picklist([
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
        ]),
        config: v.union([
          v.object({
            apiKeyHeader: v.string(),
            baseUrl: v.string(),
            models: v.array(
              v.object({
                modelId: v.string(),
                modelName: v.string(),
                modelType: v.picklist(['image', 'text']),
              }),
            ),
            defaultHeaders: v.optional(v.record(v.string(), v.string())),
            apiStyle: v.optional(v.picklist(['chat', 'responses'])),
          }),
          v.object({
            accountId: v.string(),
            gatewayId: v.string(),
            models: v.array(
              v.object({
                modelId: v.string(),
                modelName: v.string(),
                modelType: v.picklist(['image', 'text']),
              }),
            ),
            vertexProject: v.optional(v.string()),
            vertexRegion: v.optional(v.string()),
          }),
          v.object({ resourceName: v.string(), apiVersion: v.optional(v.string()) }),
          v.object({
            project: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
            region: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
            models: v.array(
              v.object({
                modelId: v.string(),
                modelName: v.string(),
                modelType: v.picklist(['image', 'text']),
              }),
            ),
          }),
          v.object({ region: v.pipe(v.string(), v.minCodePoints(1)) }),
          v.partial(v.object({})),
          v.partial(v.object({})),
          v.partial(v.object({})),
          v.partial(v.object({})),
          v.partial(v.object({})),
          v.partial(v.object({})),
          v.partial(v.object({})),
        ]),
        enabledForChat: v.boolean(),
        modelScope: v.picklist(['all', 'selected']),
        modelIds: v.array(v.string()),
        projectScope: v.picklist(['all', 'selected', 'except']),
        projectIds: v.array(v.string()),
        status: v.picklist(['active', 'out_of_credits', 'rejected', 'unreachable']),
        statusReason: v.union([v.string(), v.null()]),
        statusUpdated: v.union([v.string(), v.null()]),
      }),
    ),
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
  .input(v.object({ id: v.string() }))
  .output(
    v.array(
      v.strictObject({
        id: v.string(),
        name: v.string(),
        type: v.picklist(['image', 'text']),
        metadata: v.optional(
          v.partial(
            v.strictObject({
              contextTokens: v.number(),
              maxOutputTokens: v.number(),
              releaseDate: v.string(),
              inputCostPerMillionTokens: v.number(),
              outputCostPerMillionTokens: v.number(),
              cacheReadCostPerMillionTokens: v.number(),
              cacheWriteCostPerMillionTokens: v.number(),
              supportsToolCalling: v.boolean(),
              supportsReasoning: v.boolean(),
              supportsVision: v.boolean(),
            }),
          ),
        ),
      }),
    ),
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
  .input(v.object({ id: v.string() }))
  .output(v.array(v.string()))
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
  .input(v.object({ surface: v.picklist(['flow', 'agent', 'chat']) }))
  .output(
    v.strictObject({
      tiers: v.array(
        v.strictObject({
          id: v.string(),
          name: v.string(),
          emoji: v.string(),
          description: v.optional(v.union([v.string(), v.null()])),
          isDefault: v.boolean(),
          isFast: v.boolean(),
          main: v.strictObject({
            provider: v.picklist([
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
            ]),
            modelId: v.string(),
            name: v.string(),
            keyName: v.string(),
            metadata: v.optional(
              v.partial(
                v.strictObject({
                  contextTokens: v.number(),
                  maxOutputTokens: v.number(),
                  releaseDate: v.string(),
                  inputCostPerMillionTokens: v.number(),
                  outputCostPerMillionTokens: v.number(),
                  cacheReadCostPerMillionTokens: v.number(),
                  cacheWriteCostPerMillionTokens: v.number(),
                  supportsToolCalling: v.boolean(),
                  supportsReasoning: v.boolean(),
                  supportsVision: v.boolean(),
                }),
              ),
            ),
          }),
          fallbacks: v.array(
            v.strictObject({
              provider: v.picklist([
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
              ]),
              modelId: v.string(),
              name: v.string(),
              keyName: v.string(),
              metadata: v.optional(
                v.partial(
                  v.strictObject({
                    contextTokens: v.number(),
                    maxOutputTokens: v.number(),
                    releaseDate: v.string(),
                    inputCostPerMillionTokens: v.number(),
                    outputCostPerMillionTokens: v.number(),
                    cacheReadCostPerMillionTokens: v.number(),
                    cacheWriteCostPerMillionTokens: v.number(),
                    supportsToolCalling: v.boolean(),
                    supportsReasoning: v.boolean(),
                    supportsVision: v.boolean(),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
      credits: v.optional(
        v.union([
          v.strictObject({
            providerConfigId: v.string(),
            defaultTierId: v.string(),
            tiers: v.array(
              v.strictObject({
                id: v.string(),
                label: v.string(),
                model: v.strictObject({
                  provider: v.picklist([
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
                  ]),
                  modelId: v.string(),
                  name: v.string(),
                  keyName: v.string(),
                  metadata: v.optional(
                    v.partial(
                      v.strictObject({
                        contextTokens: v.number(),
                        maxOutputTokens: v.number(),
                        releaseDate: v.string(),
                        inputCostPerMillionTokens: v.number(),
                        outputCostPerMillionTokens: v.number(),
                        cacheReadCostPerMillionTokens: v.number(),
                        cacheWriteCostPerMillionTokens: v.number(),
                        supportsToolCalling: v.boolean(),
                        supportsReasoning: v.boolean(),
                        supportsVision: v.boolean(),
                      }),
                    ),
                  ),
                }),
              }),
            ),
          }),
          v.null(),
        ]),
      ),
      keys: v.array(
        v.strictObject({
          providerConfigId: v.string(),
          provider: v.picklist([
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
          ]),
          name: v.string(),
          models: v.array(
            v.strictObject({
              id: v.string(),
              name: v.string(),
              type: v.picklist(['image', 'text']),
              metadata: v.optional(
                v.partial(
                  v.strictObject({
                    contextTokens: v.number(),
                    maxOutputTokens: v.number(),
                    releaseDate: v.string(),
                    inputCostPerMillionTokens: v.number(),
                    outputCostPerMillionTokens: v.number(),
                    cacheReadCostPerMillionTokens: v.number(),
                    cacheWriteCostPerMillionTokens: v.number(),
                    supportsToolCalling: v.boolean(),
                    supportsReasoning: v.boolean(),
                    supportsVision: v.boolean(),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
      defaultChoice: v.optional(
        v.union([
          v.union([
            v.strictObject({ type: v.literal('tier'), tierId: v.string() }),
            v.strictObject({
              type: v.literal('model'),
              provider: v.picklist([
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
              ]),
              providerConfigId: v.string(),
              modelId: v.string(),
            }),
          ]),
          v.null(),
        ]),
      ),
      movedTiers: v.record(v.string(), v.string()),
      specificModelsHidden: v.boolean(),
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
    v.union([
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('openai'),
        config: v.partial(v.object({})),
        auth: v.strictObject({ apiKey: v.string() }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('openrouter'),
        config: v.partial(v.object({})),
        auth: v.strictObject({ apiKey: v.string() }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('anthropic'),
        config: v.partial(v.object({})),
        auth: v.strictObject({ apiKey: v.string() }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('azure'),
        config: v.object({ resourceName: v.string(), apiVersion: v.optional(v.string()) }),
        auth: v.strictObject({ apiKey: v.string() }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('google'),
        config: v.partial(v.object({})),
        auth: v.strictObject({ apiKey: v.string() }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('cloudflare-gateway'),
        config: v.object({
          accountId: v.string(),
          gatewayId: v.string(),
          models: v.array(
            v.object({
              modelId: v.string(),
              modelName: v.string(),
              modelType: v.picklist(['image', 'text']),
            }),
          ),
          vertexProject: v.optional(v.string()),
          vertexRegion: v.optional(v.string()),
        }),
        auth: v.strictObject({ apiKey: v.string() }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('custom'),
        config: v.object({
          apiKeyHeader: v.string(),
          baseUrl: v.string(),
          models: v.array(
            v.object({
              modelId: v.string(),
              modelName: v.string(),
              modelType: v.picklist(['image', 'text']),
            }),
          ),
          defaultHeaders: v.optional(v.record(v.string(), v.string())),
          apiStyle: v.optional(v.picklist(['chat', 'responses'])),
        }),
        auth: v.strictObject({ apiKey: v.string() }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('activepieces'),
        config: v.partial(v.object({})),
        auth: v.strictObject({ apiKey: v.string(), apiKeyHash: v.string() }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('bedrock'),
        config: v.object({ region: v.pipe(v.string(), v.minCodePoints(1)) }),
        auth: v.strictObject({
          accessKeyId: v.pipe(v.string(), v.minCodePoints(1)),
          secretAccessKey: v.pipe(v.string(), v.minCodePoints(1)),
          sessionToken: v.optional(v.string()),
        }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('vertex'),
        config: v.object({
          project: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
          region: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
          models: v.array(
            v.object({
              modelId: v.string(),
              modelName: v.string(),
              modelType: v.picklist(['image', 'text']),
            }),
          ),
        }),
        auth: v.strictObject({ serviceAccountJson: v.pipe(v.string(), v.minCodePoints(1)) }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('mistral'),
        config: v.partial(v.object({})),
        auth: v.strictObject({ apiKey: v.string() }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('xai'),
        config: v.partial(v.object({})),
        auth: v.strictObject({ apiKey: v.string() }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('deepseek'),
        config: v.partial(v.object({})),
        auth: v.strictObject({ apiKey: v.string() }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('zai'),
        config: v.partial(v.object({})),
        auth: v.strictObject({ apiKey: v.string() }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('qwen'),
        config: v.partial(v.object({})),
        auth: v.strictObject({ apiKey: v.string() }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('minimax'),
        config: v.partial(v.object({})),
        auth: v.strictObject({ apiKey: v.string() }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('moonshot'),
        config: v.partial(v.object({})),
        auth: v.strictObject({ apiKey: v.string() }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('meta'),
        config: v.partial(v.object({})),
        auth: v.strictObject({ apiKey: v.string() }),
      }),
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        provider: v.literal('nvidia'),
        config: v.partial(v.object({})),
        auth: v.strictObject({ apiKey: v.string() }),
      }),
    ]),
  )
  .output(
    v.object({
      id: v.string(),
      name: v.string(),
      provider: v.picklist([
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
      ]),
      config: v.union([
        v.object({
          apiKeyHeader: v.string(),
          baseUrl: v.string(),
          models: v.array(
            v.object({
              modelId: v.string(),
              modelName: v.string(),
              modelType: v.picklist(['image', 'text']),
            }),
          ),
          defaultHeaders: v.optional(v.record(v.string(), v.string())),
          apiStyle: v.optional(v.picklist(['chat', 'responses'])),
        }),
        v.object({
          accountId: v.string(),
          gatewayId: v.string(),
          models: v.array(
            v.object({
              modelId: v.string(),
              modelName: v.string(),
              modelType: v.picklist(['image', 'text']),
            }),
          ),
          vertexProject: v.optional(v.string()),
          vertexRegion: v.optional(v.string()),
        }),
        v.object({ resourceName: v.string(), apiVersion: v.optional(v.string()) }),
        v.object({
          project: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
          region: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
          models: v.array(
            v.object({
              modelId: v.string(),
              modelName: v.string(),
              modelType: v.picklist(['image', 'text']),
            }),
          ),
        }),
        v.object({ region: v.pipe(v.string(), v.minCodePoints(1)) }),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
      ]),
      enabledForChat: v.boolean(),
      modelScope: v.picklist(['all', 'selected']),
      modelIds: v.array(v.string()),
      projectScope: v.picklist(['all', 'selected', 'except']),
      projectIds: v.array(v.string()),
      status: v.picklist(['active', 'out_of_credits', 'rejected', 'unreachable']),
      statusReason: v.union([v.string(), v.null()]),
      statusUpdated: v.union([v.string(), v.null()]),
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
  .input(v.object({ id: v.string() }))
  .output(
    v.strictObject({ status: v.picklist(['active', 'out_of_credits', 'rejected', 'unreachable']) }),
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
    v.object({
      id: v.string(),
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      config: v.optional(
        v.union([
          v.object({
            apiKeyHeader: v.string(),
            baseUrl: v.string(),
            models: v.array(
              v.object({
                modelId: v.string(),
                modelName: v.string(),
                modelType: v.picklist(['image', 'text']),
              }),
            ),
            defaultHeaders: v.optional(v.record(v.string(), v.string())),
            apiStyle: v.optional(v.picklist(['chat', 'responses'])),
          }),
          v.object({
            accountId: v.string(),
            gatewayId: v.string(),
            models: v.array(
              v.object({
                modelId: v.string(),
                modelName: v.string(),
                modelType: v.picklist(['image', 'text']),
              }),
            ),
            vertexProject: v.optional(v.string()),
            vertexRegion: v.optional(v.string()),
          }),
          v.object({ resourceName: v.string(), apiVersion: v.optional(v.string()) }),
          v.object({
            project: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
            region: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
            models: v.array(
              v.object({
                modelId: v.string(),
                modelName: v.string(),
                modelType: v.picklist(['image', 'text']),
              }),
            ),
          }),
          v.object({ region: v.pipe(v.string(), v.minCodePoints(1)) }),
          v.partial(v.object({})),
          v.partial(v.object({})),
          v.partial(v.object({})),
          v.partial(v.object({})),
          v.partial(v.object({})),
          v.partial(v.object({})),
          v.partial(v.object({})),
        ]),
      ),
      auth: v.optional(
        v.union([
          v.strictObject({ apiKey: v.string() }),
          v.strictObject({ apiKey: v.string() }),
          v.strictObject({ apiKey: v.string() }),
          v.strictObject({ apiKey: v.string() }),
          v.strictObject({ apiKey: v.string() }),
          v.strictObject({ apiKey: v.string() }),
          v.strictObject({ apiKey: v.string() }),
          v.strictObject({ apiKey: v.string(), apiKeyHash: v.string() }),
          v.strictObject({
            accessKeyId: v.pipe(v.string(), v.minCodePoints(1)),
            secretAccessKey: v.pipe(v.string(), v.minCodePoints(1)),
            sessionToken: v.optional(v.string()),
          }),
          v.strictObject({ serviceAccountJson: v.pipe(v.string(), v.minCodePoints(1)) }),
          v.strictObject({ apiKey: v.string() }),
        ]),
      ),
      enabledForChat: v.optional(v.boolean()),
      modelScope: v.optional(v.picklist(['all', 'selected'])),
      modelIds: v.optional(v.array(v.string())),
      projectScope: v.optional(v.picklist(['all', 'selected', 'except'])),
      projectIds: v.optional(v.array(v.string())),
    }),
  )
  .output(
    v.object({
      id: v.string(),
      name: v.string(),
      provider: v.picklist([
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
      ]),
      config: v.union([
        v.object({
          apiKeyHeader: v.string(),
          baseUrl: v.string(),
          models: v.array(
            v.object({
              modelId: v.string(),
              modelName: v.string(),
              modelType: v.picklist(['image', 'text']),
            }),
          ),
          defaultHeaders: v.optional(v.record(v.string(), v.string())),
          apiStyle: v.optional(v.picklist(['chat', 'responses'])),
        }),
        v.object({
          accountId: v.string(),
          gatewayId: v.string(),
          models: v.array(
            v.object({
              modelId: v.string(),
              modelName: v.string(),
              modelType: v.picklist(['image', 'text']),
            }),
          ),
          vertexProject: v.optional(v.string()),
          vertexRegion: v.optional(v.string()),
        }),
        v.object({ resourceName: v.string(), apiVersion: v.optional(v.string()) }),
        v.object({
          project: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
          region: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
          models: v.array(
            v.object({
              modelId: v.string(),
              modelName: v.string(),
              modelType: v.picklist(['image', 'text']),
            }),
          ),
        }),
        v.object({ region: v.pipe(v.string(), v.minCodePoints(1)) }),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
      ]),
      enabledForChat: v.boolean(),
      modelScope: v.picklist(['all', 'selected']),
      modelIds: v.array(v.string()),
      projectScope: v.picklist(['all', 'selected', 'except']),
      projectIds: v.array(v.string()),
      status: v.picklist(['active', 'out_of_credits', 'rejected', 'unreachable']),
      statusReason: v.union([v.string(), v.null()]),
      statusUpdated: v.union([v.string(), v.null()]),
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
  .input(v.object({ id: v.string() }))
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
    v.array(
      v.strictObject({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        name: v.string(),
        emoji: v.string(),
        description: v.optional(v.union([v.string(), v.null()])),
        position: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-9007199254740991),
          v.maxValue(9007199254740991),
        ),
        entries: v.array(
          v.strictObject({
            configId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
            modelId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          }),
        ),
        isDefault: v.boolean(),
        isFast: v.boolean(),
        thinkingBudget: v.optional(
          v.union([
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-9007199254740991),
              v.maxValue(9007199254740991),
            ),
            v.null(),
          ]),
        ),
        deleted: v.optional(v.union([v.string(), v.null()])),
        replacedBy: v.optional(
          v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()]),
        ),
      }),
    ),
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
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      emoji: v.pipe(
        v.string(),
        v.regex(/^(\p{Extended_Pictographic}|\p{Regional_Indicator})/u),
        v.minCodePoints(1),
        v.maxCodePoints(16),
      ),
      description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(120)), v.null()])),
      entries: v.pipe(
        v.array(
          v.object({
            configId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
            modelId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          }),
        ),
        v.minLength(1),
        v.maxLength(5),
      ),
      thinkingBudget: v.optional(
        v.union([
          v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(64000)),
          v.null(),
        ]),
      ),
    }),
  )
  .output(
    v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      name: v.string(),
      emoji: v.string(),
      description: v.optional(v.union([v.string(), v.null()])),
      position: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-9007199254740991),
        v.maxValue(9007199254740991),
      ),
      entries: v.array(
        v.strictObject({
          configId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
          modelId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        }),
      ),
      isDefault: v.boolean(),
      isFast: v.boolean(),
      thinkingBudget: v.optional(
        v.union([
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-9007199254740991),
            v.maxValue(9007199254740991),
          ),
          v.null(),
        ]),
      ),
      deleted: v.optional(v.union([v.string(), v.null()])),
      replacedBy: v.optional(v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()])),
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
    v.object({
      tierIds: v.pipe(v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))), v.minLength(1)),
    }),
  )
  .output(
    v.array(
      v.strictObject({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        name: v.string(),
        emoji: v.string(),
        description: v.optional(v.union([v.string(), v.null()])),
        position: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-9007199254740991),
          v.maxValue(9007199254740991),
        ),
        entries: v.array(
          v.strictObject({
            configId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
            modelId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          }),
        ),
        isDefault: v.boolean(),
        isFast: v.boolean(),
        thinkingBudget: v.optional(
          v.union([
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-9007199254740991),
              v.maxValue(9007199254740991),
            ),
            v.null(),
          ]),
        ),
        deleted: v.optional(v.union([v.string(), v.null()])),
        replacedBy: v.optional(
          v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()]),
        ),
      }),
    ),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40))),
      emoji: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(\p{Extended_Pictographic}|\p{Regional_Indicator})/u),
          v.minCodePoints(1),
          v.maxCodePoints(16),
        ),
      ),
      description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(120)), v.null()])),
      entries: v.optional(
        v.pipe(
          v.array(
            v.object({
              configId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
              modelId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            }),
          ),
          v.minLength(1),
          v.maxLength(5),
        ),
      ),
      thinkingBudget: v.optional(
        v.union([
          v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(64000)),
          v.null(),
        ]),
      ),
      isDefault: v.optional(v.literal(true)),
      isFast: v.optional(v.literal(true)),
    }),
  )
  .output(
    v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      name: v.string(),
      emoji: v.string(),
      description: v.optional(v.union([v.string(), v.null()])),
      position: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-9007199254740991),
        v.maxValue(9007199254740991),
      ),
      entries: v.array(
        v.strictObject({
          configId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
          modelId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        }),
      ),
      isDefault: v.boolean(),
      isFast: v.boolean(),
      thinkingBudget: v.optional(
        v.union([
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-9007199254740991),
            v.maxValue(9007199254740991),
          ),
          v.null(),
        ]),
      ),
      deleted: v.optional(v.union([v.string(), v.null()])),
      replacedBy: v.optional(v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()])),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      replacedBy: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))),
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
    v.array(
      v.strictObject({
        id: v.string(),
        capability: v.picklist(['WEB_SEARCH', 'WEB_SCRAPING', 'IMAGE_GENERATION', 'EMBEDDINGS']),
        provider: v.picklist(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
        config: v.union([v.record(v.string(), v.any()), v.null()]),
        enabled: v.boolean(),
        hasApiKey: v.boolean(),
      }),
    ),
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
    v.object({
      capability: v.picklist(['WEB_SEARCH', 'WEB_SCRAPING', 'IMAGE_GENERATION', 'EMBEDDINGS']),
      provider: v.picklist(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
      auth: v.optional(v.object({ apiKey: v.pipe(v.string(), v.minCodePoints(1)) })),
      config: v.optional(v.record(v.string(), v.any())),
      enabled: v.optional(v.boolean()),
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
    v.object({
      id: v.string(),
      provider: v.optional(v.picklist(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider'])),
      auth: v.optional(v.object({ apiKey: v.pipe(v.string(), v.minCodePoints(1)) })),
      config: v.optional(v.record(v.string(), v.any())),
      enabled: v.optional(v.boolean()),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      period: v.picklist([
        '1h',
        '6h',
        '12h',
        '24h',
        '7d',
        '30d',
        '90d',
        'this-month',
        'last-month',
      ]),
      scope: v.picklist(['all', 'production', 'testing']),
    }),
  )
  .output(
    v.strictObject({
      history: v.strictObject({
        trackingSince: v.union([v.string(), v.null()]),
        hasAnyUsage: v.boolean(),
        coveredDays: v.number(),
        periodDays: v.number(),
        currentCoverage: v.number(),
        comparable: v.boolean(),
      }),
      ranges: v.strictObject({
        current: v.strictObject({ start: v.string(), end: v.string() }),
        previous: v.strictObject({ start: v.string(), end: v.string() }),
      }),
      totals: v.strictObject({
        spendUsd: v.number(),
        previousSpendUsd: v.number(),
        calls: v.number(),
        previousCalls: v.number(),
        tokens: v.number(),
        previousTokens: v.number(),
        cacheShare: v.number(),
        managedCredits: v.number(),
      }),
      series: v.array(
        v.strictObject({
          label: v.string(),
          spendUsd: v.union([v.number(), v.null()]),
          calls: v.union([v.number(), v.null()]),
          tokens: v.union([v.number(), v.null()]),
          previousSpendUsd: v.union([v.number(), v.null()]),
          previousCalls: v.union([v.number(), v.null()]),
          previousTokens: v.union([v.number(), v.null()]),
        }),
      ),
      bySource: v.array(
        v.strictObject({
          source: v.picklist(['flow-steps', 'agent-steps', 'agents', 'chat', 'knowledge-base']),
          spendUsd: v.number(),
        }),
      ),
      top: v.pipe(
        v.record(
          v.string(),
          v.array(
            v.strictObject({
              dimension: v.picklist(['project', 'flow', 'agent', 'user', 'key', 'model']),
              id: v.string(),
              name: v.union([v.string(), v.null()]),
              parent: v.optional(v.string()),
              provider: v.optional(
                v.picklist([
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
                ]),
              ),
              flowCount: v.optional(v.number()),
              agentCount: v.optional(v.number()),
              spendUsd: v.number(),
              previousSpendUsd: v.number(),
              calls: v.number(),
              tokens: v.number(),
              comparable: v.boolean(),
              sharedUsd: v.optional(v.number()),
              inputPrice: v.optional(v.number()),
              outputPrice: v.optional(v.number()),
            }),
          ),
        ),
        v.check((input) =>
          Object.keys(input).every((key) =>
            ['project', 'flow', 'agent', 'user', 'key', 'model'].includes(key),
          ),
        ),
      ),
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
    v.object({
      period: v.picklist([
        '1h',
        '6h',
        '12h',
        '24h',
        '7d',
        '30d',
        '90d',
        'this-month',
        'last-month',
      ]),
      scope: v.picklist(['all', 'production', 'testing']),
      dimension: v.picklist(['project', 'flow', 'agent', 'user', 'key', 'model']),
    }),
  )
  .output(
    v.strictObject({
      history: v.strictObject({
        trackingSince: v.union([v.string(), v.null()]),
        hasAnyUsage: v.boolean(),
        coveredDays: v.number(),
        periodDays: v.number(),
        currentCoverage: v.number(),
        comparable: v.boolean(),
      }),
      ranges: v.strictObject({
        current: v.strictObject({ start: v.string(), end: v.string() }),
        previous: v.strictObject({ start: v.string(), end: v.string() }),
      }),
      items: v.array(
        v.strictObject({
          dimension: v.picklist(['project', 'flow', 'agent', 'user', 'key', 'model']),
          id: v.string(),
          name: v.union([v.string(), v.null()]),
          parent: v.optional(v.string()),
          provider: v.optional(
            v.picklist([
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
            ]),
          ),
          flowCount: v.optional(v.number()),
          agentCount: v.optional(v.number()),
          spendUsd: v.number(),
          previousSpendUsd: v.number(),
          calls: v.number(),
          tokens: v.number(),
          comparable: v.boolean(),
          sharedUsd: v.optional(v.number()),
          inputPrice: v.optional(v.number()),
          outputPrice: v.optional(v.number()),
        }),
      ),
      count: v.number(),
      itemsSpendUsd: v.number(),
      totalSpendUsd: v.number(),
      truncated: v.boolean(),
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
    v.object({
      dimension: v.picklist(['project', 'flow', 'agent', 'user', 'key', 'model']),
      id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
      period: v.picklist([
        '1h',
        '6h',
        '12h',
        '24h',
        '7d',
        '30d',
        '90d',
        'this-month',
        'last-month',
      ]),
      scope: v.picklist(['all', 'production', 'testing']),
    }),
  )
  .output(
    v.strictObject({
      history: v.strictObject({
        trackingSince: v.union([v.string(), v.null()]),
        hasAnyUsage: v.boolean(),
        coveredDays: v.number(),
        periodDays: v.number(),
        currentCoverage: v.number(),
        comparable: v.boolean(),
      }),
      ranges: v.strictObject({
        current: v.strictObject({ start: v.string(), end: v.string() }),
        previous: v.strictObject({ start: v.string(), end: v.string() }),
      }),
      item: v.strictObject({
        dimension: v.picklist(['project', 'flow', 'agent', 'user', 'key', 'model']),
        id: v.string(),
        name: v.union([v.string(), v.null()]),
        parent: v.optional(v.string()),
        provider: v.optional(
          v.picklist([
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
          ]),
        ),
        flowCount: v.optional(v.number()),
        agentCount: v.optional(v.number()),
        spendUsd: v.number(),
        previousSpendUsd: v.number(),
        calls: v.number(),
        tokens: v.number(),
        comparable: v.boolean(),
        sharedUsd: v.optional(v.number()),
        inputPrice: v.optional(v.number()),
        outputPrice: v.optional(v.number()),
      }),
      series: v.array(
        v.strictObject({
          label: v.string(),
          spendUsd: v.union([v.number(), v.null()]),
          calls: v.union([v.number(), v.null()]),
          tokens: v.union([v.number(), v.null()]),
          previousSpendUsd: v.union([v.number(), v.null()]),
          previousCalls: v.union([v.number(), v.null()]),
          previousTokens: v.union([v.number(), v.null()]),
        }),
      ),
      related: v.pipe(
        v.record(
          v.string(),
          v.array(
            v.strictObject({
              dimension: v.picklist(['project', 'flow', 'agent', 'user', 'key', 'model']),
              id: v.string(),
              name: v.union([v.string(), v.null()]),
              parent: v.optional(v.string()),
              provider: v.optional(
                v.picklist([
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
                ]),
              ),
              flowCount: v.optional(v.number()),
              agentCount: v.optional(v.number()),
              spendUsd: v.number(),
              previousSpendUsd: v.number(),
              calls: v.number(),
              tokens: v.number(),
              comparable: v.boolean(),
              sharedUsd: v.optional(v.number()),
              inputPrice: v.optional(v.number()),
              outputPrice: v.optional(v.number()),
            }),
          ),
        ),
        v.check((input) =>
          Object.keys(input).every((key) =>
            ['project', 'flow', 'agent', 'user', 'key', 'model'].includes(key),
          ),
        ),
      ),
      bySource: v.optional(
        v.array(
          v.strictObject({
            source: v.picklist(['flow-steps', 'agent-steps', 'agents', 'chat', 'knowledge-base']),
            spendUsd: v.number(),
          }),
        ),
      ),
      runs: v.optional(v.number()),
      reportedUsd: v.optional(v.number()),
      estimatedUsd: v.optional(v.number()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
