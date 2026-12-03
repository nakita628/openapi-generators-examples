import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Folders: t.procedure
    .input(
      z.object({
        limit: z.number().exactOptional(),
        cursor: z.string().exactOptional(),
        projectId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Folders: t.procedure
    .input(z.object({ displayName: z.string(), projectId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FoldersId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1FoldersId: t.procedure
    .input(z.object({ id: z.string(), displayName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FoldersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Flows: t.procedure
    .input(
      z.object({
        folderId: z.string().exactOptional(),
        limit: z.number().exactOptional(),
        cursor: z.string().exactOptional(),
        status: z.array(z.enum(['ENABLED', 'DISABLED'])).exactOptional(),
        projectId: z.string(),
        name: z.string().exactOptional(),
        agentExternalIds: z.array(z.string()).exactOptional(),
        versionState: z.enum(['LOCKED', 'DRAFT']).exactOptional(),
        connectionExternalIds: z.array(z.string()).exactOptional(),
        externalIds: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        data: z.array(
          z.strictObject({
            id: z.string(),
            created: z.string(),
            updated: z.string(),
            projectId: z.string(),
            externalId: z.string(),
            ownerId: z.union([z.string(), z.null()]).exactOptional(),
            folderId: z.union([z.string(), z.null()]).exactOptional(),
            status: z.enum(['ENABLED', 'DISABLED']),
            publishedVersionId: z.union([z.string(), z.null()]).exactOptional(),
            metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
            operationStatus: z.enum(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
            timeSavedPerRun: z.union([z.number(), z.null()]).exactOptional(),
            templateId: z.union([z.string(), z.null()]).exactOptional(),
            version: z.strictObject({
              id: z.string(),
              created: z.string(),
              updated: z.string(),
              flowId: z.string(),
              displayName: z.string(),
              trigger: z.union([
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  nextAction: z.any().exactOptional(),
                  lastUpdatedDate: z.string(),
                  type: z.literal('PIECE_TRIGGER'),
                  settings: z.strictObject({
                    sampleData: z
                      .strictObject({
                        sampleDataFileId: z.string().exactOptional(),
                        sampleDataInputFileId: z.string().exactOptional(),
                        lastTestDate: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    propertySettings: z.record(
                      z.string(),
                      z.strictObject({
                        type: z.enum(['MANUAL', 'DYNAMIC']),
                        schema: z.any().exactOptional(),
                      }),
                    ),
                    customLogoUrl: z.string().exactOptional(),
                    pieceName: z.string(),
                    pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                    triggerName: z.string().exactOptional(),
                    input: z.record(z.string(), z.any()),
                  }),
                }),
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  nextAction: z.any().exactOptional(),
                  lastUpdatedDate: z.string(),
                  type: z.literal('EMPTY'),
                  settings: z.any(),
                }),
              ]),
              updatedBy: z.union([z.string(), z.null()]).exactOptional(),
              valid: z.boolean(),
              schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
              agentIds: z.array(z.string()),
              state: z.enum(['LOCKED', 'DRAFT']),
              connectionIds: z.array(z.string()),
              backupFiles: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
              notes: z.array(
                z.strictObject({
                  id: z.string(),
                  content: z.string(),
                  ownerId: z.union([z.string(), z.null()]).exactOptional(),
                  color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                  position: z.strictObject({ x: z.number(), y: z.number() }),
                  size: z.strictObject({ width: z.number(), height: z.number() }),
                  createdAt: z.string(),
                  updatedAt: z.string(),
                }),
              ),
            }),
            triggerSource: z
              .strictObject({
                schedule: z
                  .union([
                    z.strictObject({
                      type: z.literal('CRON_EXPRESSION'),
                      cronExpression: z.string(),
                      timezone: z.string(),
                    }),
                    z.null(),
                  ])
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        ),
        next: z.union([z.string(), z.null()]).exactOptional(),
        previous: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Flows: t.procedure
    .input(
      z.object({
        displayName: z.string(),
        folderId: z.string().exactOptional(),
        folderName: z.string().exactOptional(),
        projectId: z.string(),
        templateId: z.string().exactOptional(),
        metadata: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        projectId: z.string(),
        externalId: z.string(),
        ownerId: z.union([z.string(), z.null()]).exactOptional(),
        folderId: z.union([z.string(), z.null()]).exactOptional(),
        status: z.enum(['ENABLED', 'DISABLED']),
        publishedVersionId: z.union([z.string(), z.null()]).exactOptional(),
        metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
        operationStatus: z.enum(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
        timeSavedPerRun: z.union([z.number(), z.null()]).exactOptional(),
        templateId: z.union([z.string(), z.null()]).exactOptional(),
        version: z.strictObject({
          id: z.string(),
          created: z.string(),
          updated: z.string(),
          flowId: z.string(),
          displayName: z.string(),
          trigger: z.union([
            z.strictObject({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              lastUpdatedDate: z.string(),
              type: z.literal('PIECE_TRIGGER'),
              settings: z.strictObject({
                sampleData: z
                  .strictObject({
                    sampleDataFileId: z.string().exactOptional(),
                    sampleDataInputFileId: z.string().exactOptional(),
                    lastTestDate: z.string().exactOptional(),
                  })
                  .exactOptional(),
                propertySettings: z.record(
                  z.string(),
                  z.strictObject({
                    type: z.enum(['MANUAL', 'DYNAMIC']),
                    schema: z.any().exactOptional(),
                  }),
                ),
                customLogoUrl: z.string().exactOptional(),
                pieceName: z.string(),
                pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                triggerName: z.string().exactOptional(),
                input: z.record(z.string(), z.any()),
              }),
            }),
            z.strictObject({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              lastUpdatedDate: z.string(),
              type: z.literal('EMPTY'),
              settings: z.any(),
            }),
          ]),
          updatedBy: z.union([z.string(), z.null()]).exactOptional(),
          valid: z.boolean(),
          schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
          agentIds: z.array(z.string()),
          state: z.enum(['LOCKED', 'DRAFT']),
          connectionIds: z.array(z.string()),
          backupFiles: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
          notes: z.array(
            z.strictObject({
              id: z.string(),
              content: z.string(),
              ownerId: z.union([z.string(), z.null()]).exactOptional(),
              color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
              position: z.strictObject({ x: z.number(), y: z.number() }),
              size: z.strictObject({ width: z.number(), height: z.number() }),
              createdAt: z.string(),
              updatedAt: z.string(),
            }),
          ),
        }),
        triggerSource: z
          .strictObject({
            schedule: z
              .union([
                z.strictObject({
                  type: z.literal('CRON_EXPRESSION'),
                  cronExpression: z.string(),
                  timezone: z.string(),
                }),
                z.null(),
              ])
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsId: t.procedure
    .input(
      z.object({
        versionId: z.string().exactOptional(),
        id: z.string().regex(/^[0-9a-zA-Z]{21}$/),
      }),
    )
    .output(
      z.strictObject({
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        projectId: z.string(),
        externalId: z.string(),
        ownerId: z.union([z.string(), z.null()]).exactOptional(),
        folderId: z.union([z.string(), z.null()]).exactOptional(),
        status: z.enum(['ENABLED', 'DISABLED']),
        publishedVersionId: z.union([z.string(), z.null()]).exactOptional(),
        metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
        operationStatus: z.enum(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
        timeSavedPerRun: z.union([z.number(), z.null()]).exactOptional(),
        templateId: z.union([z.string(), z.null()]).exactOptional(),
        version: z.strictObject({
          id: z.string(),
          created: z.string(),
          updated: z.string(),
          flowId: z.string(),
          displayName: z.string(),
          trigger: z.union([
            z.strictObject({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              lastUpdatedDate: z.string(),
              type: z.literal('PIECE_TRIGGER'),
              settings: z.strictObject({
                sampleData: z
                  .strictObject({
                    sampleDataFileId: z.string().exactOptional(),
                    sampleDataInputFileId: z.string().exactOptional(),
                    lastTestDate: z.string().exactOptional(),
                  })
                  .exactOptional(),
                propertySettings: z.record(
                  z.string(),
                  z.strictObject({
                    type: z.enum(['MANUAL', 'DYNAMIC']),
                    schema: z.any().exactOptional(),
                  }),
                ),
                customLogoUrl: z.string().exactOptional(),
                pieceName: z.string(),
                pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                triggerName: z.string().exactOptional(),
                input: z.record(z.string(), z.any()),
              }),
            }),
            z.strictObject({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              lastUpdatedDate: z.string(),
              type: z.literal('EMPTY'),
              settings: z.any(),
            }),
          ]),
          updatedBy: z.union([z.string(), z.null()]).exactOptional(),
          valid: z.boolean(),
          schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
          agentIds: z.array(z.string()),
          state: z.enum(['LOCKED', 'DRAFT']),
          connectionIds: z.array(z.string()),
          backupFiles: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
          notes: z.array(
            z.strictObject({
              id: z.string(),
              content: z.string(),
              ownerId: z.union([z.string(), z.null()]).exactOptional(),
              color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
              position: z.strictObject({ x: z.number(), y: z.number() }),
              size: z.strictObject({ width: z.number(), height: z.number() }),
              createdAt: z.string(),
              updatedAt: z.string(),
            }),
          ),
        }),
        triggerSource: z
          .strictObject({
            schedule: z
              .union([
                z.strictObject({
                  type: z.literal('CRON_EXPRESSION'),
                  cronExpression: z.string(),
                  timezone: z.string(),
                }),
                z.null(),
              ])
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowsId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        body: z.union([
          z
            .object({
              type: z.literal('MOVE_ACTION'),
              request: z.object({
                name: z.string(),
                newParentStep: z.string(),
                stepLocationRelativeToNewParent: z
                  .enum(['AFTER', 'INSIDE_LOOP', 'INSIDE_BRANCH'])
                  .exactOptional(),
                branchIndex: z.number().exactOptional(),
              }),
            })
            .meta({ description: 'Move Action' }),
          z
            .object({
              type: z.literal('CHANGE_STATUS'),
              request: z.object({ status: z.enum(['ENABLED', 'DISABLED']) }),
            })
            .meta({ description: 'Change Status' }),
          z
            .object({
              type: z.literal('LOCK_AND_PUBLISH'),
              request: z.object({ status: z.enum(['ENABLED', 'DISABLED']).exactOptional() }),
            })
            .meta({ description: 'Lock and Publish' }),
          z
            .object({
              type: z.literal('USE_AS_DRAFT'),
              request: z.object({ versionId: z.string() }),
            })
            .meta({ description: 'Copy as Draft' }),
          z
            .object({ type: z.literal('LOCK_FLOW'), request: z.object({}) })
            .meta({ description: 'Lock Flow' }),
          z
            .object({
              type: z.literal('IMPORT_FLOW'),
              request: z.object({
                displayName: z.string(),
                trigger: z.union([
                  z.object({
                    name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                    valid: z.boolean(),
                    displayName: z.string(),
                    nextAction: z.any().exactOptional(),
                    lastUpdatedDate: z.string(),
                    type: z.literal('PIECE_TRIGGER'),
                    settings: z.object({
                      sampleData: z
                        .object({
                          sampleDataFileId: z.string().exactOptional(),
                          sampleDataInputFileId: z.string().exactOptional(),
                          lastTestDate: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      propertySettings: z.record(
                        z.string(),
                        z.object({
                          type: z.enum(['MANUAL', 'DYNAMIC']),
                          schema: z.any().exactOptional(),
                        }),
                      ),
                      customLogoUrl: z.string().exactOptional(),
                      pieceName: z.string(),
                      pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                      triggerName: z.string().exactOptional(),
                      input: z.record(z.string(), z.any()),
                    }),
                  }),
                  z.object({
                    name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                    valid: z.boolean(),
                    displayName: z.string(),
                    nextAction: z.any().exactOptional(),
                    lastUpdatedDate: z.string(),
                    type: z.literal('EMPTY'),
                    settings: z.any(),
                  }),
                ]),
                schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
                notes: z
                  .union([
                    z.array(
                      z.object({
                        id: z.string(),
                        content: z.string(),
                        ownerId: z.union([z.string(), z.null()]).exactOptional(),
                        color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                        position: z.object({ x: z.number(), y: z.number() }),
                        size: z.object({ width: z.number(), height: z.number() }),
                        createdAt: z.string(),
                        updatedAt: z.string(),
                      }),
                    ),
                    z.null(),
                  ])
                  .exactOptional(),
              }),
            })
            .meta({ description: 'Import Flow' }),
          z
            .object({
              type: z.literal('CHANGE_NAME'),
              request: z.object({ displayName: z.string() }),
            })
            .meta({ description: 'Change Name' }),
          z
            .object({
              type: z.literal('DELETE_ACTION'),
              request: z.object({ names: z.array(z.string()) }),
            })
            .meta({ description: 'Delete Action' }),
          z
            .object({
              type: z.literal('UPDATE_ACTION'),
              request: z.union([
                z.intersection(
                  z.object({
                    name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                    valid: z.boolean(),
                    displayName: z.string(),
                    skip: z.boolean().exactOptional(),
                    type: z.literal('CODE'),
                  }),
                  z.object({
                    settings: z.object({
                      customLogoUrl: z.string().exactOptional(),
                      sourceCode: z.object({ packageJson: z.string(), code: z.string() }),
                      input: z.record(z.string(), z.any()),
                      errorHandlingOptions: z
                        .object({
                          continueOnFailure: z
                            .object({ value: z.boolean().exactOptional() })
                            .exactOptional(),
                          retryOnFailure: z
                            .object({ value: z.boolean().exactOptional() })
                            .exactOptional(),
                        })
                        .exactOptional(),
                    }),
                  }),
                ),
                z.intersection(
                  z.object({
                    name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                    valid: z.boolean(),
                    displayName: z.string(),
                    skip: z.boolean().exactOptional(),
                    type: z.literal('LOOP_ON_ITEMS'),
                  }),
                  z.object({
                    settings: z.object({
                      customLogoUrl: z.string().exactOptional(),
                      items: z.string(),
                    }),
                  }),
                ),
                z.intersection(
                  z.object({
                    name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                    valid: z.boolean(),
                    displayName: z.string(),
                    skip: z.boolean().exactOptional(),
                    type: z.literal('PIECE'),
                  }),
                  z.object({
                    settings: z.object({
                      customLogoUrl: z.string().exactOptional(),
                      propertySettings: z.record(
                        z.string(),
                        z.object({
                          type: z.enum(['MANUAL', 'DYNAMIC']),
                          schema: z.any().exactOptional(),
                        }),
                      ),
                      pieceName: z.string(),
                      pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                      actionName: z.string().exactOptional(),
                      input: z.record(z.string(), z.any()),
                      errorHandlingOptions: z
                        .object({
                          continueOnFailure: z
                            .object({ value: z.boolean().exactOptional() })
                            .exactOptional(),
                          retryOnFailure: z
                            .object({ value: z.boolean().exactOptional() })
                            .exactOptional(),
                        })
                        .exactOptional(),
                    }),
                  }),
                ),
                z.intersection(
                  z.object({
                    name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                    valid: z.boolean(),
                    displayName: z.string(),
                    skip: z.boolean().exactOptional(),
                    type: z.literal('ROUTER'),
                  }),
                  z.object({
                    settings: z.object({
                      customLogoUrl: z.string().exactOptional(),
                      branches: z.array(
                        z.union([
                          z.object({
                            conditions: z.array(
                              z.array(
                                z.union([
                                  z.object({
                                    firstValue: z.string(),
                                    secondValue: z.string(),
                                    caseSensitive: z.boolean().exactOptional(),
                                    operator: z
                                      .union([
                                        z.literal('TEXT_CONTAINS'),
                                        z.literal('TEXT_DOES_NOT_CONTAIN'),
                                        z.literal('TEXT_EXACTLY_MATCHES'),
                                        z.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                        z.literal('TEXT_START_WITH'),
                                        z.literal('TEXT_DOES_NOT_START_WITH'),
                                        z.literal('TEXT_ENDS_WITH'),
                                        z.literal('TEXT_DOES_NOT_END_WITH'),
                                        z.literal('LIST_CONTAINS'),
                                        z.literal('LIST_DOES_NOT_CONTAIN'),
                                      ])
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    firstValue: z.string(),
                                    secondValue: z.string(),
                                    operator: z
                                      .union([
                                        z.literal('NUMBER_IS_GREATER_THAN'),
                                        z.literal('NUMBER_IS_LESS_THAN'),
                                        z.literal('NUMBER_IS_EQUAL_TO'),
                                      ])
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    firstValue: z.string(),
                                    secondValue: z.string(),
                                    operator: z
                                      .union([
                                        z.literal('DATE_IS_BEFORE'),
                                        z.literal('DATE_IS_EQUAL'),
                                        z.literal('DATE_IS_AFTER'),
                                      ])
                                      .exactOptional(),
                                  }),
                                  z.object({
                                    firstValue: z.string(),
                                    operator: z
                                      .union([
                                        z.literal('EXISTS'),
                                        z.literal('DOES_NOT_EXIST'),
                                        z.literal('BOOLEAN_IS_TRUE'),
                                        z.literal('BOOLEAN_IS_FALSE'),
                                        z.literal('LIST_IS_EMPTY'),
                                        z.literal('LIST_IS_NOT_EMPTY'),
                                      ])
                                      .exactOptional(),
                                  }),
                                ]),
                              ),
                            ),
                            branchType: z.literal('CONDITION'),
                            branchName: z.string(),
                          }),
                          z.object({ branchType: z.literal('FALLBACK'), branchName: z.string() }),
                        ]),
                      ),
                      executionType: z.enum(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                    }),
                  }),
                ),
              ]),
            })
            .meta({ description: 'Update Action' }),
          z
            .object({
              type: z.literal('ADD_ACTION'),
              request: z.object({
                parentStep: z.string(),
                stepLocationRelativeToParent: z
                  .enum(['AFTER', 'INSIDE_LOOP', 'INSIDE_BRANCH'])
                  .exactOptional(),
                branchIndex: z.number().exactOptional(),
                action: z.union([
                  z.intersection(
                    z.object({
                      name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                      valid: z.boolean(),
                      displayName: z.string(),
                      skip: z.boolean().exactOptional(),
                      type: z.literal('CODE'),
                    }),
                    z.object({
                      settings: z.object({
                        customLogoUrl: z.string().exactOptional(),
                        sourceCode: z.object({ packageJson: z.string(), code: z.string() }),
                        input: z.record(z.string(), z.any()),
                        errorHandlingOptions: z
                          .object({
                            continueOnFailure: z
                              .object({ value: z.boolean().exactOptional() })
                              .exactOptional(),
                            retryOnFailure: z
                              .object({ value: z.boolean().exactOptional() })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      }),
                    }),
                  ),
                  z.intersection(
                    z.object({
                      name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                      valid: z.boolean(),
                      displayName: z.string(),
                      skip: z.boolean().exactOptional(),
                      type: z.literal('LOOP_ON_ITEMS'),
                    }),
                    z.object({
                      settings: z.object({
                        customLogoUrl: z.string().exactOptional(),
                        items: z.string(),
                      }),
                    }),
                  ),
                  z.intersection(
                    z.object({
                      name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                      valid: z.boolean(),
                      displayName: z.string(),
                      skip: z.boolean().exactOptional(),
                      type: z.literal('PIECE'),
                    }),
                    z.object({
                      settings: z.object({
                        customLogoUrl: z.string().exactOptional(),
                        propertySettings: z.record(
                          z.string(),
                          z.object({
                            type: z.enum(['MANUAL', 'DYNAMIC']),
                            schema: z.any().exactOptional(),
                          }),
                        ),
                        pieceName: z.string(),
                        pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                        actionName: z.string().exactOptional(),
                        input: z.record(z.string(), z.any()),
                        errorHandlingOptions: z
                          .object({
                            continueOnFailure: z
                              .object({ value: z.boolean().exactOptional() })
                              .exactOptional(),
                            retryOnFailure: z
                              .object({ value: z.boolean().exactOptional() })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      }),
                    }),
                  ),
                  z.intersection(
                    z.object({
                      name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                      valid: z.boolean(),
                      displayName: z.string(),
                      skip: z.boolean().exactOptional(),
                      type: z.literal('ROUTER'),
                    }),
                    z.object({
                      settings: z.object({
                        customLogoUrl: z.string().exactOptional(),
                        branches: z.array(
                          z.union([
                            z.object({
                              conditions: z.array(
                                z.array(
                                  z.union([
                                    z.object({
                                      firstValue: z.string(),
                                      secondValue: z.string(),
                                      caseSensitive: z.boolean().exactOptional(),
                                      operator: z
                                        .union([
                                          z.literal('TEXT_CONTAINS'),
                                          z.literal('TEXT_DOES_NOT_CONTAIN'),
                                          z.literal('TEXT_EXACTLY_MATCHES'),
                                          z.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                          z.literal('TEXT_START_WITH'),
                                          z.literal('TEXT_DOES_NOT_START_WITH'),
                                          z.literal('TEXT_ENDS_WITH'),
                                          z.literal('TEXT_DOES_NOT_END_WITH'),
                                          z.literal('LIST_CONTAINS'),
                                          z.literal('LIST_DOES_NOT_CONTAIN'),
                                        ])
                                        .exactOptional(),
                                    }),
                                    z.object({
                                      firstValue: z.string(),
                                      secondValue: z.string(),
                                      operator: z
                                        .union([
                                          z.literal('NUMBER_IS_GREATER_THAN'),
                                          z.literal('NUMBER_IS_LESS_THAN'),
                                          z.literal('NUMBER_IS_EQUAL_TO'),
                                        ])
                                        .exactOptional(),
                                    }),
                                    z.object({
                                      firstValue: z.string(),
                                      secondValue: z.string(),
                                      operator: z
                                        .union([
                                          z.literal('DATE_IS_BEFORE'),
                                          z.literal('DATE_IS_EQUAL'),
                                          z.literal('DATE_IS_AFTER'),
                                        ])
                                        .exactOptional(),
                                    }),
                                    z.object({
                                      firstValue: z.string(),
                                      operator: z
                                        .union([
                                          z.literal('EXISTS'),
                                          z.literal('DOES_NOT_EXIST'),
                                          z.literal('BOOLEAN_IS_TRUE'),
                                          z.literal('BOOLEAN_IS_FALSE'),
                                          z.literal('LIST_IS_EMPTY'),
                                          z.literal('LIST_IS_NOT_EMPTY'),
                                        ])
                                        .exactOptional(),
                                    }),
                                  ]),
                                ),
                              ),
                              branchType: z.literal('CONDITION'),
                              branchName: z.string(),
                            }),
                            z.object({ branchType: z.literal('FALLBACK'), branchName: z.string() }),
                          ]),
                        ),
                        executionType: z.enum(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                      }),
                    }),
                  ),
                ]),
              }),
            })
            .meta({ description: 'Add Action' }),
          z
            .object({
              type: z.literal('UPDATE_TRIGGER'),
              request: z.union([
                z.object({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  nextAction: z.any().exactOptional(),
                  type: z.literal('EMPTY'),
                  settings: z.any(),
                }),
                z.intersection(
                  z.object({
                    name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                    valid: z.boolean(),
                    displayName: z.string(),
                    nextAction: z.any().exactOptional(),
                    type: z.literal('PIECE_TRIGGER'),
                  }),
                  z.object({
                    settings: z.object({
                      propertySettings: z.record(
                        z.string(),
                        z.object({
                          type: z.enum(['MANUAL', 'DYNAMIC']),
                          schema: z.any().exactOptional(),
                        }),
                      ),
                      customLogoUrl: z.string().exactOptional(),
                      pieceName: z.string(),
                      pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                      triggerName: z.string().exactOptional(),
                      input: z.record(z.string(), z.any()),
                    }),
                  }),
                ),
              ]),
            })
            .meta({ description: 'Update Trigger' }),
          z
            .object({
              type: z.literal('CHANGE_FOLDER'),
              request: z.object({ folderId: z.union([z.string(), z.null()]).exactOptional() }),
            })
            .meta({ description: 'Change Folder' }),
          z
            .object({
              type: z.literal('DUPLICATE_ACTION'),
              request: z.object({ stepName: z.string() }),
            })
            .meta({ description: 'Duplicate Action' }),
          z
            .object({
              type: z.literal('DELETE_BRANCH'),
              request: z.object({ branchIndex: z.number(), stepName: z.string() }),
            })
            .meta({ description: 'Delete Branch' }),
          z
            .object({
              type: z.literal('ADD_BRANCH'),
              request: z.object({
                branchIndex: z.number(),
                stepName: z.string(),
                conditions: z
                  .array(
                    z.array(
                      z.union([
                        z.object({
                          firstValue: z.string(),
                          secondValue: z.string(),
                          caseSensitive: z.boolean().exactOptional(),
                          operator: z
                            .union([
                              z.literal('TEXT_CONTAINS'),
                              z.literal('TEXT_DOES_NOT_CONTAIN'),
                              z.literal('TEXT_EXACTLY_MATCHES'),
                              z.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                              z.literal('TEXT_START_WITH'),
                              z.literal('TEXT_DOES_NOT_START_WITH'),
                              z.literal('TEXT_ENDS_WITH'),
                              z.literal('TEXT_DOES_NOT_END_WITH'),
                              z.literal('LIST_CONTAINS'),
                              z.literal('LIST_DOES_NOT_CONTAIN'),
                            ])
                            .exactOptional(),
                        }),
                        z.object({
                          firstValue: z.string(),
                          secondValue: z.string(),
                          operator: z
                            .union([
                              z.literal('NUMBER_IS_GREATER_THAN'),
                              z.literal('NUMBER_IS_LESS_THAN'),
                              z.literal('NUMBER_IS_EQUAL_TO'),
                            ])
                            .exactOptional(),
                        }),
                        z.object({
                          firstValue: z.string(),
                          secondValue: z.string(),
                          operator: z
                            .union([
                              z.literal('DATE_IS_BEFORE'),
                              z.literal('DATE_IS_EQUAL'),
                              z.literal('DATE_IS_AFTER'),
                            ])
                            .exactOptional(),
                        }),
                        z.object({
                          firstValue: z.string(),
                          operator: z
                            .union([
                              z.literal('EXISTS'),
                              z.literal('DOES_NOT_EXIST'),
                              z.literal('BOOLEAN_IS_TRUE'),
                              z.literal('BOOLEAN_IS_FALSE'),
                              z.literal('LIST_IS_EMPTY'),
                              z.literal('LIST_IS_NOT_EMPTY'),
                            ])
                            .exactOptional(),
                        }),
                      ]),
                    ),
                  )
                  .exactOptional(),
                branchName: z.string(),
              }),
            })
            .meta({ description: 'Add Branch' }),
          z
            .object({
              type: z.literal('DUPLICATE_BRANCH'),
              request: z.object({ branchIndex: z.number(), stepName: z.string() }),
            })
            .meta({ description: 'Duplicate Branch' }),
          z
            .object({
              type: z.literal('SET_SKIP_ACTION'),
              request: z.object({ names: z.array(z.string()), skip: z.boolean() }),
            })
            .meta({ description: 'Skip Action' }),
          z
            .object({
              type: z.literal('UPDATE_METADATA'),
              request: z.object({
                metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
              }),
            })
            .meta({ description: 'Update Metadata' }),
          z.object({
            type: z.literal('MOVE_BRANCH'),
            request: z.object({
              sourceBranchIndex: z.number(),
              targetBranchIndex: z.number(),
              stepName: z.string(),
            }),
          }),
          z.object({
            type: z.literal('SAVE_SAMPLE_DATA'),
            request: z.object({
              stepName: z.string(),
              payload: z.any(),
              type: z.enum(['INPUT', 'OUTPUT']),
            }),
          }),
          z
            .object({
              type: z.literal('UPDATE_MINUTES_SAVED'),
              request: z.object({
                timeSavedPerRun: z.union([z.number(), z.null()]).exactOptional(),
              }),
            })
            .meta({ description: 'Update Minutes Saved' }),
          z
            .object({ type: z.literal('UPDATE_OWNER'), request: z.object({ ownerId: z.string() }) })
            .meta({ description: 'Update Owner' }),
          z
            .object({
              type: z.literal('UPDATE_NOTE'),
              request: z.object({
                id: z.string(),
                content: z.string(),
                ownerId: z.union([z.string(), z.null()]).exactOptional(),
                color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                position: z.object({ x: z.number(), y: z.number() }),
                size: z.object({ width: z.number(), height: z.number() }),
              }),
            })
            .meta({ description: 'Update Note' }),
          z
            .object({ type: z.literal('DELETE_NOTE'), request: z.object({ id: z.string() }) })
            .meta({ description: 'Delete Note' }),
          z
            .object({
              type: z.literal('ADD_NOTE'),
              request: z.object({
                id: z.string(),
                content: z.string(),
                color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                position: z.object({ x: z.number(), y: z.number() }),
                size: z.object({ width: z.number(), height: z.number() }),
              }),
            })
            .meta({ description: 'Add Note' }),
          z
            .object({
              type: z.literal('UPDATE_SAMPLE_DATA_INFO'),
              request: z.object({
                stepName: z.string(),
                sampleDataSettings: z
                  .union([
                    z.object({
                      sampleDataFileId: z.string().exactOptional(),
                      sampleDataInputFileId: z.string().exactOptional(),
                    }),
                    z.null(),
                  ])
                  .exactOptional(),
              }),
            })
            .meta({ description: 'Update Sample Data Info' }),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FlowsId: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsIdTemplate: t.procedure
    .input(
      z.object({
        versionId: z.string().exactOptional(),
        id: z.string().regex(/^[0-9a-zA-Z]{21}$/),
      }),
    )
    .output(
      z.strictObject({
        name: z.string(),
        type: z.enum(['OFFICIAL', 'SHARED', 'CUSTOM']),
        summary: z.string(),
        description: z.string(),
        tags: z.array(
          z.strictObject({
            title: z.string(),
            color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
            icon: z.string().exactOptional(),
          }),
        ),
        blogUrl: z.union([z.string(), z.null()]).exactOptional(),
        metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
        author: z.string(),
        categories: z.array(z.string()),
        pieces: z.array(z.string()),
        flows: z
          .array(
            z.strictObject({
              displayName: z.string(),
              trigger: z.union([
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  nextAction: z.any().exactOptional(),
                  lastUpdatedDate: z.string(),
                  type: z.literal('PIECE_TRIGGER'),
                  settings: z.strictObject({
                    sampleData: z
                      .strictObject({
                        sampleDataFileId: z.string().exactOptional(),
                        sampleDataInputFileId: z.string().exactOptional(),
                        lastTestDate: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    propertySettings: z.record(
                      z.string(),
                      z.strictObject({
                        type: z.enum(['MANUAL', 'DYNAMIC']),
                        schema: z.any().exactOptional(),
                      }),
                    ),
                    customLogoUrl: z.string().exactOptional(),
                    pieceName: z.string(),
                    pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                    triggerName: z.string().exactOptional(),
                    input: z.record(z.string(), z.any()),
                  }),
                }),
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  nextAction: z.any().exactOptional(),
                  lastUpdatedDate: z.string(),
                  type: z.literal('EMPTY'),
                  settings: z.any(),
                }),
              ]),
              valid: z.boolean(),
              schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
              description: z.string().exactOptional(),
              notes: z
                .array(
                  z.strictObject({
                    id: z.string(),
                    content: z.string(),
                    ownerId: z.union([z.string(), z.null()]).exactOptional(),
                    color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                    position: z.strictObject({ x: z.number(), y: z.number() }),
                    size: z.strictObject({ width: z.number(), height: z.number() }),
                    createdAt: z.string(),
                    updatedAt: z.string(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        tables: z
          .array(
            z.strictObject({
              name: z.string(),
              externalId: z.string(),
              fields: z.array(
                z.strictObject({
                  name: z.string(),
                  type: z.string(),
                  data: z
                    .union([
                      z.strictObject({ options: z.array(z.strictObject({ value: z.string() })) }),
                      z.null(),
                    ])
                    .exactOptional(),
                  externalId: z.string(),
                }),
              ),
              status: z.union([z.string(), z.null()]).exactOptional(),
              trigger: z.union([z.string(), z.null()]).exactOptional(),
              data: z
                .union([
                  z.strictObject({
                    type: z.literal('CSV'),
                    rows: z.array(
                      z.array(z.strictObject({ fieldId: z.string(), value: z.string() })),
                    ),
                  }),
                  z.null(),
                ])
                .exactOptional(),
            }),
          )
          .exactOptional(),
        status: z.enum(['PUBLISHED', 'ARCHIVED']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SampleDataTestStep: t.procedure
    .input(z.object({ projectId: z.string(), flowVersionId: z.string(), stepName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SampleData: t.procedure
    .input(
      z.object({
        flowId: z.string(),
        flowVersionId: z.string(),
        stepName: z.string(),
        projectId: z.string(),
        type: z.enum(['INPUT', 'OUTPUT']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowRuns: t.procedure
    .input(
      z.object({
        flowId: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        status: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        limit: z.number().exactOptional(),
        cursor: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
        projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        failedStepName: z.string().exactOptional(),
        flowRunIds: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)).exactOptional(),
        includeArchived: z.boolean(),
      }),
    )
    .output(
      z.strictObject({
        data: z.array(
          z.strictObject({
            id: z.string(),
            created: z.string(),
            updated: z.string(),
            projectId: z.string(),
            flowId: z.string(),
            parentRunId: z.string().exactOptional(),
            failParentOnFailure: z.boolean(),
            triggeredBy: z.string().exactOptional(),
            tags: z.array(z.string()).exactOptional(),
            flowVersionId: z.string(),
            flowVersion: z
              .strictObject({ displayName: z.string().exactOptional() })
              .exactOptional(),
            logsFileId: z.union([z.string(), z.null()]).exactOptional(),
            status: z.enum([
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
            startTime: z.union([z.string(), z.null()]).exactOptional(),
            finishTime: z.union([z.string(), z.null()]).exactOptional(),
            environment: z.enum(['PRODUCTION', 'TESTING']),
            failedStep: z
              .strictObject({ name: z.string(), displayName: z.string() })
              .exactOptional(),
            stepNameToTest: z.string().exactOptional(),
            archivedAt: z.union([z.string(), z.null()]).exactOptional(),
            stepsCount: z.number().exactOptional(),
          }),
        ),
        next: z.union([z.string(), z.null()]).exactOptional(),
        previous: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowRunsCountByStatus: t.procedure
    .input(
      z.object({
        projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        data: z.array(
          z.strictObject({
            status: z.enum([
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
            count: z.number(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowRunsId: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }))
    .output(FlowRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowRunsCancel: t.procedure
    .input(
      z.object({
        projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        flowRunIds: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)).exactOptional(),
        excludeFlowRunIds: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)).exactOptional(),
        status: z.array(z.union([z.literal('PAUSED'), z.literal('QUEUED')])).exactOptional(),
        flowId: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)).exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppConnections: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        projectId: z.string(),
        scope: z.enum(['PROJECT', 'PLATFORM']).exactOptional(),
        pieceName: z.array(z.string()).exactOptional(),
        displayName: z.string().exactOptional(),
        status: z.array(z.enum(['ACTIVE', 'MISSING', 'ERROR'])).exactOptional(),
        limit: z.number().exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        data: z.array(AppConnectionSchema),
        next: z.union([z.string(), z.null()]).exactOptional(),
        previous: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppConnections: t.procedure
    .input(
      z.union([
        z
          .object({
            externalId: z.string(),
            displayName: z.string(),
            pieceName: z.string(),
            projectId: z.string(),
            metadata: z.record(z.string(), z.any()).exactOptional(),
            pieceVersion: z.string().exactOptional(),
            type: z.literal('SECRET_TEXT'),
            value: z.object({ type: z.literal('SECRET_TEXT'), secret_text: z.string().min(1) }),
          })
          .meta({ description: 'Secret Text' }),
        z
          .object({
            externalId: z.string(),
            displayName: z.string(),
            pieceName: z.string(),
            projectId: z.string(),
            metadata: z.record(z.string(), z.any()).exactOptional(),
            pieceVersion: z.string().exactOptional(),
            type: z.literal('OAUTH2'),
            value: z.object({
              client_id: z.string().min(1),
              code: z.string().min(1),
              code_challenge: z.string().exactOptional(),
              scope: z.string(),
              authorization_method: z.enum(['HEADER', 'BODY']).exactOptional(),
              client_secret: z.string().min(1),
              grant_type: z.enum(['authorization_code', 'client_credentials']).exactOptional(),
              props: z.record(z.string(), z.any()).exactOptional(),
              redirect_url: z.string().min(1),
              type: z.literal('OAUTH2'),
            }),
          })
          .meta({ description: 'OAuth2' }),
        z
          .object({
            externalId: z.string(),
            displayName: z.string(),
            pieceName: z.string(),
            projectId: z.string(),
            metadata: z.record(z.string(), z.any()).exactOptional(),
            pieceVersion: z.string().exactOptional(),
            type: z.literal('CLOUD_OAUTH2'),
            value: z.object({
              client_id: z.string().min(1),
              code: z.string().min(1),
              code_challenge: z.string().exactOptional(),
              scope: z.string(),
              authorization_method: z.enum(['HEADER', 'BODY']).exactOptional(),
              props: z.record(z.string(), z.any()).exactOptional(),
              type: z.literal('CLOUD_OAUTH2'),
            }),
          })
          .meta({ description: 'Cloud OAuth2' }),
        z
          .object({
            externalId: z.string(),
            displayName: z.string(),
            pieceName: z.string(),
            projectId: z.string(),
            metadata: z.record(z.string(), z.any()).exactOptional(),
            pieceVersion: z.string().exactOptional(),
            type: z.literal('PLATFORM_OAUTH2'),
            value: z.object({
              client_id: z.string().min(1),
              code: z.string().min(1),
              code_challenge: z.string().exactOptional(),
              scope: z.string(),
              authorization_method: z.enum(['HEADER', 'BODY']).exactOptional(),
              props: z.record(z.string(), z.any()).exactOptional(),
              type: z.literal('PLATFORM_OAUTH2'),
              redirect_url: z.string().min(1),
            }),
          })
          .meta({ description: 'Platform OAuth2' }),
        z
          .object({
            externalId: z.string(),
            displayName: z.string(),
            pieceName: z.string(),
            projectId: z.string(),
            metadata: z.record(z.string(), z.any()).exactOptional(),
            pieceVersion: z.string().exactOptional(),
            type: z.literal('BASIC_AUTH'),
            value: z.object({
              username: z.string().min(1),
              password: z.string().min(1),
              type: z.literal('BASIC_AUTH'),
            }),
          })
          .meta({ description: 'Basic Auth' }),
        z
          .object({
            externalId: z.string(),
            displayName: z.string(),
            pieceName: z.string(),
            projectId: z.string(),
            metadata: z.record(z.string(), z.any()).exactOptional(),
            pieceVersion: z.string().exactOptional(),
            type: z.literal('CUSTOM_AUTH'),
            value: z.object({
              type: z.literal('CUSTOM_AUTH'),
              props: z.record(z.string(), z.any()),
            }),
          })
          .meta({ description: 'Custom Auth' }),
        z
          .object({
            externalId: z.string(),
            displayName: z.string(),
            pieceName: z.string(),
            projectId: z.string(),
            metadata: z.record(z.string(), z.any()).exactOptional(),
            pieceVersion: z.string().exactOptional(),
            type: z.literal('NO_AUTH'),
            value: z.object({ type: z.literal('NO_AUTH') }),
          })
          .meta({ description: 'No Auth' }),
        z
          .object({
            externalId: z.string(),
            displayName: z.string(),
            pieceName: z.string(),
            projectId: z.string(),
            metadata: z.record(z.string(), z.any()).exactOptional(),
            pieceVersion: z.string().exactOptional(),
            type: z.literal('PLACEHOLDER'),
          })
          .meta({ description: 'Placeholder' }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppConnectionsId: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }))
    .output(AppConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppConnectionsId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        displayName: z.string().min(1),
        metadata: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppConnectionsId: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppConnectionsOwners: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(
      z.strictObject({
        data: z.array(
          z.strictObject({ firstName: z.string(), lastName: z.string(), email: z.string() }),
        ),
        next: z.union([z.string(), z.null()]).exactOptional(),
        previous: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppConnectionsReplace: t.procedure
    .input(
      z.object({
        sourceAppConnectionId: z.string(),
        targetAppConnectionId: z.string(),
        projectId: z.string(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppConnectionsOauth2AuthorizationUrl: t.procedure
    .input(
      z.object({
        pieceName: z.string(),
        pieceVersion: z.string().exactOptional(),
        projectId: z.string().exactOptional(),
        clientId: z.string(),
        redirectUrl: z.string(),
        props: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(
      z.strictObject({ authorizationUrl: z.string(), codeVerifier: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Variables: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        cursor: z.string().exactOptional(),
        limit: z.number().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        data: z.array(VariableSchema),
        next: z.union([z.string(), z.null()]).exactOptional(),
        previous: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Variables: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        name: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1),
        value: z.string().min(1),
        metadata: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VariablesId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        value: z.string().min(1).exactOptional(),
        metadata: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VariablesId: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PlatformsId: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }))
    .output(
      z.strictObject({
        federatedAuthProviders: z
          .union([
            z.strictObject({ saml: z.union([z.strictObject({}), z.null()]).exactOptional() }),
            z.null(),
          ])
          .exactOptional(),
        plan: z.strictObject({
          plan: z.union([z.string(), z.null()]).exactOptional(),
          includedAiCredits: z.number(),
          lastFreeAiCreditsRenewalDate: z.union([z.string(), z.null()]).exactOptional(),
          tablesEnabled: z.boolean(),
          eventStreamingEnabled: z.boolean(),
          aiCreditsAutoTopUpState: z.enum(['enabled', 'disabled']),
          aiCreditsAutoTopUpThreshold: z.union([z.number(), z.null()]).exactOptional(),
          aiCreditsAutoTopUpCreditsToAdd: z.union([z.number(), z.null()]).exactOptional(),
          maxAutoTopUpCreditsMonthly: z.union([z.number(), z.null()]).exactOptional(),
          environmentsEnabled: z.boolean(),
          analyticsEnabled: z.boolean(),
          showPoweredBy: z.boolean(),
          auditLogEnabled: z.boolean(),
          embeddingEnabled: z.boolean(),
          agentsEnabled: z.boolean(),
          aiProvidersEnabled: z.boolean(),
          chatEnabled: z.boolean(),
          managePiecesEnabled: z.boolean(),
          manageTemplatesEnabled: z.boolean(),
          customAppearanceEnabled: z.boolean(),
          teamProjectsLimit: z.enum(['NONE', 'ONE', 'UNLIMITED']),
          projectRolesEnabled: z.boolean(),
          globalConnectionsEnabled: z.boolean(),
          customRolesEnabled: z.boolean(),
          apiKeysEnabled: z.boolean(),
          ssoEnabled: z.boolean(),
          secretManagersEnabled: z.boolean(),
          scimEnabled: z.boolean(),
          licenseKey: z.union([z.string(), z.null()]).exactOptional(),
          licenseExpiresAt: z.union([z.string(), z.null()]).exactOptional(),
          stripeCustomerId: z.union([z.string(), z.null()]).exactOptional(),
          stripeSubscriptionId: z.union([z.string(), z.null()]).exactOptional(),
          stripeSubscriptionStatus: z.union([z.string(), z.null()]).exactOptional(),
          stripeSubscriptionStartDate: z.union([z.number(), z.null()]).exactOptional(),
          stripeSubscriptionEndDate: z.union([z.number(), z.null()]).exactOptional(),
          stripeSubscriptionCancelDate: z.union([z.number(), z.null()]).exactOptional(),
          projectsLimit: z.union([z.number(), z.null()]).exactOptional(),
          activeFlowsLimit: z.union([z.number(), z.null()]).exactOptional(),
          dedicatedWorkers: z
            .union([z.strictObject({ trustedEnvironment: z.boolean() }), z.null()])
            .exactOptional(),
          canary: z.boolean(),
          customDomainsEnabled: z.boolean(),
          workerGroupId: z.union([z.string(), z.null()]).exactOptional(),
        }),
        usage: z
          .strictObject({
            totalAiCreditsUsed: z.number(),
            totalAiCreditsUsedThisMonth: z.number(),
            aiCreditsRemaining: z.number(),
            aiCreditsLimit: z.number(),
            activeFlows: z.number(),
          })
          .exactOptional(),
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        ownerId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        name: z.string(),
        primaryColor: z.string(),
        logoIconUrl: z.string(),
        fullLogoUrl: z.string(),
        favIconUrl: z.string(),
        filteredPieceNames: z.array(z.string()),
        filteredPieceBehavior: z.enum(['ALLOWED', 'BLOCKED']),
        cloudAuthEnabled: z.boolean(),
        googleAuthEnabled: z.boolean(),
        enforceAllowedAuthDomains: z.boolean(),
        allowedAuthDomains: z.array(z.string()),
        allowedEmbedOrigins: z.array(z.string()),
        ssoDomain: z.union([z.string(), z.null()]).exactOptional(),
        ssoDomainVerification: z
          .union([
            z.strictObject({
              status: z.enum(['PENDING_VERIFICATION', 'VERIFIED']),
              record: z.strictObject({
                type: z.literal('TXT'),
                name: z.string(),
                value: z.string(),
              }),
              createdAt: z.string(),
            }),
            z.null(),
          ])
          .exactOptional(),
        emailAuthEnabled: z.boolean(),
        pinnedPieces: z.array(z.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdMcpServer: t.procedure
    .input(z.object({ projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdMcpServer: t.procedure
    .input(
      z.object({
        projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        disabledTools: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdMcpServerRotate: t.procedure
    .input(z.object({ projectId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1McpServer: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1McpServer: t.procedure
    .input(z.object({ disabledTools: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1McpServerRotate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1McpOauthApprove: t.procedure
    .input(z.object({ authRequestId: z.string(), projectId: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdAgentToolsMcpValidate: t.procedure
    .input(
      z.object({
        projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        type: z.literal('MCP'),
        toolName: z.string().min(1),
        serverUrl: z.url(),
        protocol: z.enum(['sse', 'streamable-http', 'http']),
        auth: z.xor([
          z.object({ type: z.literal('none') }),
          z.object({ type: z.literal('access_token'), accessToken: z.string() }),
          z.object({ type: z.literal('api_key'), apiKey: z.string(), apiKeyHeader: z.string() }),
          z.object({ type: z.literal('headers'), headers: z.record(z.string(), z.string()) }),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Users: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.number().exactOptional(),
        externalId: z.string().exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        data: z.array(UserSchema),
        next: z.union([z.string(), z.null()]).exactOptional(),
        previous: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersId: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }))
    .output(
      z.strictObject({
        id: z.string(),
        email: z.string(),
        firstName: z.string(),
        status: z.enum(['ACTIVE', 'INACTIVE']),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
        platformId: z.union([z.string(), z.null()]).exactOptional(),
        platformRole: z.enum(['ADMIN', 'MEMBER', 'OPERATOR']),
        lastName: z.string(),
        created: z.string(),
        updated: z.string(),
        lastActiveDate: z.union([z.string(), z.null()]).exactOptional(),
        imageUrl: z.union([z.string(), z.null()]).exactOptional(),
        badges: z.array(z.strictObject({ name: z.string(), created: z.string() })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        status: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
        platformRole: z.enum(['ADMIN', 'MEMBER', 'OPERATOR']).exactOptional(),
        externalId: z.string().exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersId: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserInvitations: t.procedure
    .input(
      z.object({
        limit: z.number().exactOptional(),
        cursor: z.string().exactOptional(),
        type: z.enum(['PLATFORM', 'PROJECT']),
        projectId: z.union([z.string(), z.null()]).exactOptional(),
        status: z.enum(['PENDING', 'ACCEPTED']).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        data: z.array(UserInvitationSchema),
        next: z.union([z.string(), z.null()]).exactOptional(),
        previous: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserInvitations: t.procedure
    .input(
      z.union([
        z.object({
          type: z.literal('PROJECT'),
          email: z.string(),
          projectId: z.string(),
          projectRole: z.string(),
        }),
        z.object({
          type: z.literal('PLATFORM'),
          email: z.string(),
          platformRole: z.enum(['ADMIN', 'MEMBER', 'OPERATOR']),
        }),
      ]),
    )
    .output(
      z.strictObject({
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        email: z.string(),
        status: z.enum(['PENDING', 'ACCEPTED']),
        type: z.enum(['PLATFORM', 'PROJECT']),
        platformId: z.string(),
        platformRole: z.union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()]).exactOptional(),
        projectId: z.union([z.string(), z.null()]).exactOptional(),
        projectRoleId: z.union([z.string(), z.null()]).exactOptional(),
        projectRole: z
          .union([
            z.strictObject({
              id: z.string(),
              created: z.string(),
              updated: z.string(),
              name: z.string(),
              permissions: z.array(z.string()),
              platformId: z.union([z.string(), z.null()]).exactOptional(),
              type: z.string(),
              userCount: z.number().exactOptional(),
            }),
            z.null(),
          ])
          .exactOptional(),
        link: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UserInvitationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkerMachinesQueueMetrics: t.procedure
    .output(
      z.strictObject({
        queues: z.array(
          z.strictObject({ name: z.string(), waiting: z.number(), active: z.number() }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TablesId: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }))
    .output(
      z.strictObject({
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        name: z.string(),
        folderId: z.union([z.string(), z.null()]).exactOptional(),
        projectId: z.string(),
        externalId: z.string(),
        status: z.union([z.enum(['ENABLED', 'DISABLED']), z.null()]).exactOptional(),
        trigger: z.union([z.enum(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TablesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().exactOptional(),
        trigger: z.enum(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']).exactOptional(),
        status: z.enum(['ENABLED', 'DISABLED']).exactOptional(),
        folderId: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TablesId: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tables: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        limit: z.number().exactOptional(),
        cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        externalIds: z.array(z.string()).exactOptional(),
        folderId: z.string().exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        data: z.array(
          z.strictObject({
            id: z.string(),
            created: z.string(),
            updated: z.string(),
            name: z.string(),
            folderId: z.union([z.string(), z.null()]).exactOptional(),
            projectId: z.string(),
            externalId: z.string(),
            status: z.union([z.enum(['ENABLED', 'DISABLED']), z.null()]).exactOptional(),
            trigger: z
              .union([z.enum(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']), z.null()])
              .exactOptional(),
          }),
        ),
        next: z.union([z.string(), z.null()]).exactOptional(),
        previous: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TablesIdTemplate: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }))
    .output(
      z.strictObject({
        name: z.string(),
        type: z.enum(['OFFICIAL', 'SHARED', 'CUSTOM']),
        summary: z.string(),
        description: z.string(),
        tags: z.array(
          z.strictObject({
            title: z.string(),
            color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
            icon: z.string().exactOptional(),
          }),
        ),
        blogUrl: z.union([z.string(), z.null()]).exactOptional(),
        metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
        author: z.string(),
        categories: z.array(z.string()),
        pieces: z.array(z.string()),
        flows: z
          .array(
            z.strictObject({
              displayName: z.string(),
              trigger: z.union([
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  nextAction: z.any().exactOptional(),
                  lastUpdatedDate: z.string(),
                  type: z.literal('PIECE_TRIGGER'),
                  settings: z.strictObject({
                    sampleData: z
                      .strictObject({
                        sampleDataFileId: z.string().exactOptional(),
                        sampleDataInputFileId: z.string().exactOptional(),
                        lastTestDate: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    propertySettings: z.record(
                      z.string(),
                      z.strictObject({
                        type: z.enum(['MANUAL', 'DYNAMIC']),
                        schema: z.any().exactOptional(),
                      }),
                    ),
                    customLogoUrl: z.string().exactOptional(),
                    pieceName: z.string(),
                    pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                    triggerName: z.string().exactOptional(),
                    input: z.record(z.string(), z.any()),
                  }),
                }),
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  nextAction: z.any().exactOptional(),
                  lastUpdatedDate: z.string(),
                  type: z.literal('EMPTY'),
                  settings: z.any(),
                }),
              ]),
              valid: z.boolean(),
              schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
              description: z.string().exactOptional(),
              notes: z
                .array(
                  z.strictObject({
                    id: z.string(),
                    content: z.string(),
                    ownerId: z.union([z.string(), z.null()]).exactOptional(),
                    color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                    position: z.strictObject({ x: z.number(), y: z.number() }),
                    size: z.strictObject({ width: z.number(), height: z.number() }),
                    createdAt: z.string(),
                    updatedAt: z.string(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        tables: z
          .array(
            z.strictObject({
              name: z.string(),
              externalId: z.string(),
              fields: z.array(
                z.strictObject({
                  name: z.string(),
                  type: z.string(),
                  data: z
                    .union([
                      z.strictObject({ options: z.array(z.strictObject({ value: z.string() })) }),
                      z.null(),
                    ])
                    .exactOptional(),
                  externalId: z.string(),
                }),
              ),
              status: z.union([z.string(), z.null()]).exactOptional(),
              trigger: z.union([z.string(), z.null()]).exactOptional(),
              data: z
                .union([
                  z.strictObject({
                    type: z.literal('CSV'),
                    rows: z.array(
                      z.array(z.strictObject({ fieldId: z.string(), value: z.string() })),
                    ),
                  }),
                  z.null(),
                ])
                .exactOptional(),
            }),
          )
          .exactOptional(),
        status: z.enum(['PUBLISHED', 'ARCHIVED']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TablesCount: t.procedure
    .input(z.object({ projectId: z.string(), folderId: z.string().exactOptional() }))
    .output(z.number())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TablesIdExport: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.strictObject({
        fields: z.array(z.strictObject({ id: z.string(), name: z.string() })),
        rows: z.array(z.record(z.string(), z.string())),
        name: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TablesIdWebhooks: t.procedure
    .input(
      z.object({
        id: z.string(),
        events: z.array(z.enum(['RECORD_CREATED', 'RECORD_UPDATED', 'RECORD_DELETED'])),
        webhookUrl: z.string(),
        flowId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TablesIdWebhooksWebhookId: t.procedure
    .input(z.object({ id: z.string(), webhookId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TablesIdClear: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RecordsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        cells: z
          .array(z.object({ fieldId: z.string(), value: z.union([z.string(), z.null()]) }))
          .exactOptional(),
        tableId: z.string(),
        agentUpdate: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        tableId: z.string(),
        projectId: z.string(),
        cells: z.record(
          z.string(),
          z.strictObject({
            updated: z.string(),
            created: z.string(),
            value: z.any(),
            fieldName: z.string(),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Records: t.procedure
    .input(
      z.object({
        tableId: z.string(),
        limit: z.number().exactOptional(),
        cursor: z.string().exactOptional(),
        filters: z
          .array(
            z.xor([
              z.object({ fieldId: z.string(), operator: z.literal('eq'), value: z.string() }),
              z.object({ fieldId: z.string(), operator: z.literal('neq'), value: z.string() }),
              z.object({ fieldId: z.string(), operator: z.literal('gt'), value: z.string() }),
              z.object({ fieldId: z.string(), operator: z.literal('gte'), value: z.string() }),
              z.object({ fieldId: z.string(), operator: z.literal('lt'), value: z.string() }),
              z.object({ fieldId: z.string(), operator: z.literal('lte'), value: z.string() }),
              z.object({ fieldId: z.string(), operator: z.literal('co'), value: z.string() }),
              z.object({ fieldId: z.string(), operator: z.literal('exists') }),
              z.object({ fieldId: z.string(), operator: z.literal('not_exists') }),
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        data: z.array(
          z.strictObject({
            id: z.string(),
            created: z.string(),
            updated: z.string(),
            tableId: z.string(),
            projectId: z.string(),
            cells: z.record(
              z.string(),
              z.strictObject({
                updated: z.string(),
                created: z.string(),
                value: z.any(),
                fieldName: z.string(),
              }),
            ),
          }),
        ),
        next: z.union([z.string(), z.null()]).exactOptional(),
        previous: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Records: t.procedure
    .input(z.object({ tableId: z.string(), ids: z.array(z.string()) }))
    .output(
      z.array(
        z.strictObject({
          id: z.string(),
          created: z.string(),
          updated: z.string(),
          tableId: z.string(),
          projectId: z.string(),
          cells: z.record(
            z.string(),
            z.strictObject({
              updated: z.string(),
              created: z.string(),
              value: z.any(),
              fieldName: z.string(),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KnowledgeBaseFiles: t.procedure.input(z.object({ projectId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1KnowledgeBaseFiles: t.procedure
    .input(z.object({ fileId: z.string(), displayName: z.string() }))
    .output(z.strictObject({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1KnowledgeBaseFilesUpload: t.procedure
    .input(z.object({ projectId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1KnowledgeBaseFilesId: t.procedure
    .input(z.object({ projectId: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KnowledgeBaseFilesIdChunksCount: t.procedure
    .input(z.object({ id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1KnowledgeBaseFilesIdExtractChunks: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1KnowledgeBaseFilesIdStoreChunks: t.procedure
    .input(
      z.object({
        id: z.string(),
        chunks: z.array(
          z.object({
            id: z.string().exactOptional(),
            content: z.string().exactOptional(),
            embedding: z.array(z.number()).length(768).exactOptional(),
            chunkIndex: z.number().exactOptional(),
            metadata: z.record(z.string(), z.any()).exactOptional(),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KnowledgeBaseFilesIdChunks: t.procedure
    .input(z.object({ embedded: z.enum(['true', 'false']).exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1KnowledgeBaseFilesSearch: t.procedure
    .input(
      z.object({
        knowledgeBaseFileIds: z.array(z.string()),
        queryEmbedding: z.array(z.number()).length(768),
        limit: z.int().min(1).max(100).default(5).exactOptional(),
        similarityThreshold: z.number().min(0).max(1).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TemplatesId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TemplatesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().exactOptional(),
        summary: z.string().exactOptional(),
        description: z.string().exactOptional(),
        tags: z
          .array(
            z.object({
              title: z.string(),
              color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
              icon: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        blogUrl: z.string().exactOptional(),
        metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
        status: z.enum(['PUBLISHED', 'ARCHIVED']).exactOptional(),
        categories: z.array(z.string()).exactOptional(),
        flows: z
          .array(
            z.object({
              displayName: z.string(),
              trigger: z.union([
                z.object({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  nextAction: z.any().exactOptional(),
                  lastUpdatedDate: z.string(),
                  type: z.literal('PIECE_TRIGGER'),
                  settings: z.object({
                    sampleData: z
                      .object({
                        sampleDataFileId: z.string().exactOptional(),
                        sampleDataInputFileId: z.string().exactOptional(),
                        lastTestDate: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    propertySettings: z.record(
                      z.string(),
                      z.object({
                        type: z.enum(['MANUAL', 'DYNAMIC']),
                        schema: z.any().exactOptional(),
                      }),
                    ),
                    customLogoUrl: z.string().exactOptional(),
                    pieceName: z.string(),
                    pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                    triggerName: z.string().exactOptional(),
                    input: z.record(z.string(), z.any()),
                  }),
                }),
                z.object({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  nextAction: z.any().exactOptional(),
                  lastUpdatedDate: z.string(),
                  type: z.literal('EMPTY'),
                  settings: z.any(),
                }),
              ]),
              valid: z.boolean(),
              schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
              description: z.string().exactOptional(),
              notes: z
                .array(
                  z.object({
                    id: z.string(),
                    content: z.string(),
                    ownerId: z.union([z.string(), z.null()]).exactOptional(),
                    color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                    position: z.object({ x: z.number(), y: z.number() }),
                    size: z.object({ width: z.number(), height: z.number() }),
                    createdAt: z.string(),
                    updatedAt: z.string(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TemplatesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TemplatesCategories: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Templates: t.procedure
    .input(
      z.object({
        type: z.enum(['OFFICIAL', 'SHARED', 'CUSTOM']).exactOptional(),
        pieces: z.array(z.string()).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        search: z.string().exactOptional(),
        category: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Templates: t.procedure
    .input(
      z.object({
        name: z.string(),
        summary: z.string(),
        description: z.string(),
        tags: z
          .array(
            z.object({
              title: z.string(),
              color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
              icon: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        blogUrl: z.string().exactOptional(),
        metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
        author: z.string(),
        categories: z.array(z.string()),
        type: z.enum(['OFFICIAL', 'SHARED', 'CUSTOM']),
        flows: z
          .array(
            z.object({
              displayName: z.string(),
              trigger: z.union([
                z.object({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  nextAction: z.any().exactOptional(),
                  lastUpdatedDate: z.string(),
                  type: z.literal('PIECE_TRIGGER'),
                  settings: z.object({
                    sampleData: z
                      .object({
                        sampleDataFileId: z.string().exactOptional(),
                        sampleDataInputFileId: z.string().exactOptional(),
                        lastTestDate: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    propertySettings: z.record(
                      z.string(),
                      z.object({
                        type: z.enum(['MANUAL', 'DYNAMIC']),
                        schema: z.any().exactOptional(),
                      }),
                    ),
                    customLogoUrl: z.string().exactOptional(),
                    pieceName: z.string(),
                    pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                    triggerName: z.string().exactOptional(),
                    input: z.record(z.string(), z.any()),
                  }),
                }),
                z.object({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  nextAction: z.any().exactOptional(),
                  lastUpdatedDate: z.string(),
                  type: z.literal('EMPTY'),
                  settings: z.any(),
                }),
              ]),
              valid: z.boolean(),
              schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
              description: z.string().exactOptional(),
              notes: z
                .array(
                  z.object({
                    id: z.string(),
                    content: z.string(),
                    ownerId: z.union([z.string(), z.null()]).exactOptional(),
                    color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                    position: z.object({ x: z.number(), y: z.number() }),
                    size: z.object({ width: z.number(), height: z.number() }),
                    createdAt: z.string(),
                    updatedAt: z.string(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Projects: t.procedure
    .input(
      z.object({
        externalId: z.string().exactOptional(),
        externalUserId: z.string().exactOptional(),
        limit: z.number().exactOptional(),
        cursor: z.string().exactOptional(),
        displayName: z.string().exactOptional(),
        types: z.array(z.enum(['TEAM', 'PERSONAL'])).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        data: z.array(ProjectSchema),
        next: z.union([z.string(), z.null()]).exactOptional(),
        previous: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Projects: t.procedure
    .input(
      z.object({
        displayName: z.string().regex(/^[^.\/]+$/),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
        metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
        maxConcurrentJobs: z.union([z.number(), z.null()]).exactOptional(),
        globalConnectionExternalIds: z.array(z.string()).exactOptional(),
        alertReceiverEmail: z
          .union([
            z
              .email()
              .regex(
                /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
              ),
            z.null(),
          ])
          .exactOptional(),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        releasesEnabled: z.boolean().exactOptional(),
        displayName: z
          .string()
          .regex(/^[^.\/]+$/)
          .exactOptional(),
        externalId: z.string().exactOptional(),
        metadata: z.record(z.string(), z.any()).exactOptional(),
        icon: z
          .object({
            color: z.enum([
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
          })
          .exactOptional(),
        plan: z
          .object({
            pieces: z.array(z.string()).exactOptional(),
            piecesFilterType: z.enum(['NONE', 'ALLOWED']).exactOptional(),
          })
          .exactOptional(),
        globalConnectionExternalIds: z.array(z.string()).exactOptional(),
        maxConcurrentJobs: z.union([z.int().gt(0).max(9007199254740991), z.null()]).exactOptional(),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProjectMembers: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        projectRoleId: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        data: z.array(
          z.strictObject({
            id: z.string(),
            created: z.string(),
            updated: z.string(),
            platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
            userId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
            projectId: z.string(),
            projectRoleId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
            user: UserSchema,
            projectRole: z.strictObject({
              id: z.string(),
              created: z.string(),
              updated: z.string(),
              name: z.string(),
              permissions: z.array(z.string()),
              platformId: z.union([z.string(), z.null()]).exactOptional(),
              type: z.string(),
              userCount: z.number().exactOptional(),
            }),
            project: z.strictObject({ id: z.string(), displayName: z.string() }),
          }),
        ),
        next: z.union([z.string(), z.null()]).exactOptional(),
        previous: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectMembersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Pieces: t.procedure
    .input(
      z.union([
        z
          .object({
            packageType: z.literal('ARCHIVE'),
            scope: z.literal('PLATFORM'),
            pieceName: z.string().min(1),
            pieceVersion: z.string().regex(/^[0-9]+\.[0-9]+\.[0-9]+$/),
            pieceArchive: z.object({
              filename: z.string(),
              data: z.any(),
              type: z.literal('file'),
              mimetype: z.string().exactOptional(),
            }),
          })
          .meta({ description: 'Private Piece' }),
        z
          .object({
            packageType: z.literal('REGISTRY'),
            scope: z.literal('PLATFORM'),
            pieceName: z.string().min(1),
            pieceVersion: z.string().regex(/^[0-9]+\.[0-9]+\.[0-9]+$/),
          })
          .meta({ description: 'NPM Piece' }),
      ]),
    )
    .output(z.strictObject({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GitRepos: t.procedure
    .input(
      z.object({
        projectId: z.string().min(1),
        remoteUrl: z.string().regex(/^git@[A-Za-z0-9.-]+:[A-Za-z0-9._\/-]+(\.git)?$/),
        branch: z.string().regex(/^(?!-)[A-Za-z0-9._\/-]{1,255}$/),
        branchType: z.enum(['PRODUCTION', 'DEVELOPMENT']),
        sshPrivateKey: z.string().min(1),
        slug: z.string().regex(/^(?!\.{1,2}$)[A-Za-z0-9._-]{1,128}$/),
      }),
    )
    .output(GitRepoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventDestinations: t.procedure
    .input(z.object({ cursor: z.string().exactOptional(), limit: z.number().exactOptional() }))
    .output(
      z.strictObject({
        data: z.array(
          z.xor([
            z.strictObject({
              id: z.string(),
              created: z.string(),
              updated: z.string(),
              platformId: z.string(),
              events: z.array(
                z.enum([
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
              url: z.url(),
              scope: z.literal('PLATFORM'),
            }),
            z.strictObject({
              id: z.string(),
              created: z.string(),
              updated: z.string(),
              platformId: z.string(),
              events: z.array(
                z.enum([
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
              url: z.url(),
              scope: z.literal('PROJECT'),
              projectId: z.string(),
            }),
          ]),
        ),
        next: z.union([z.string(), z.null()]).exactOptional(),
        previous: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectRolesIdProjectMembers: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.number().exactOptional(),
        id: z.string().regex(/^[0-9a-zA-Z]{21}$/),
      }),
    )
    .output(
      z.strictObject({
        data: z.array(
          z.strictObject({
            id: z.string(),
            created: z.string(),
            updated: z.string(),
            platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
            userId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
            projectId: z.string(),
            projectRoleId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
            user: UserSchema,
            projectRole: z.strictObject({
              id: z.string(),
              created: z.string(),
              updated: z.string(),
              name: z.string(),
              permissions: z.array(z.string()),
              platformId: z.union([z.string(), z.null()]).exactOptional(),
              type: z.string(),
              userCount: z.number().exactOptional(),
            }),
            project: z.strictObject({ id: z.string(), displayName: z.string() }),
          }),
        ),
        next: z.union([z.string(), z.null()]).exactOptional(),
        previous: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectReleases: t.procedure
    .input(
      z.xor([
        z.object({
          type: z.literal('ROLLBACK'),
          name: z.string(),
          description: z.union([z.string(), z.null()]).exactOptional(),
          selectedFlowsIds: z.union([z.array(z.string()), z.null()]).exactOptional(),
          projectId: z.string(),
          projectReleaseId: z.string(),
        }),
        z.object({
          type: z.literal('PROJECT'),
          name: z.string(),
          description: z.union([z.string(), z.null()]).exactOptional(),
          selectedFlowsIds: z.union([z.array(z.string()), z.null()]).exactOptional(),
          projectId: z.string(),
          targetProjectId: z.string(),
        }),
        z.object({
          type: z.literal('GIT'),
          name: z.string(),
          description: z.union([z.string(), z.null()]).exactOptional(),
          selectedFlowsIds: z.union([z.array(z.string()), z.null()]).exactOptional(),
          projectId: z.string(),
        }),
      ]),
    )
    .output(ProjectReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GlobalConnections: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        scope: z.enum(['PROJECT', 'PLATFORM']).exactOptional(),
        pieceName: z.array(z.string()).exactOptional(),
        displayName: z.string().exactOptional(),
        status: z.array(z.enum(['ACTIVE', 'MISSING', 'ERROR'])).exactOptional(),
        limit: z.number().exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        data: z.array(AppConnectionSchema),
        next: z.union([z.string(), z.null()]).exactOptional(),
        previous: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GlobalConnections: t.procedure
    .input(
      z.union([
        z.object({
          displayName: z.string(),
          pieceName: z.string(),
          metadata: z.record(z.string(), z.any()).exactOptional(),
          pieceVersion: z.string().exactOptional(),
          type: z.literal('SECRET_TEXT'),
          value: z.object({ type: z.literal('SECRET_TEXT'), secret_text: z.string().min(1) }),
          scope: z.literal('PLATFORM'),
          projectIds: z.array(z.string()),
          externalId: z.string().exactOptional(),
          preSelectForNewProjects: z.boolean().exactOptional(),
        }),
        z.object({
          displayName: z.string(),
          pieceName: z.string(),
          metadata: z.record(z.string(), z.any()).exactOptional(),
          pieceVersion: z.string().exactOptional(),
          type: z.literal('OAUTH2'),
          value: z.object({
            client_id: z.string().min(1),
            code: z.string().min(1),
            code_challenge: z.string().exactOptional(),
            scope: z.string(),
            authorization_method: z.enum(['HEADER', 'BODY']).exactOptional(),
            client_secret: z.string().min(1),
            grant_type: z.enum(['authorization_code', 'client_credentials']).exactOptional(),
            props: z.record(z.string(), z.any()).exactOptional(),
            redirect_url: z.string().min(1),
            type: z.literal('OAUTH2'),
          }),
          scope: z.literal('PLATFORM'),
          projectIds: z.array(z.string()),
          externalId: z.string().exactOptional(),
          preSelectForNewProjects: z.boolean().exactOptional(),
        }),
        z.object({
          displayName: z.string(),
          pieceName: z.string(),
          metadata: z.record(z.string(), z.any()).exactOptional(),
          pieceVersion: z.string().exactOptional(),
          type: z.literal('CLOUD_OAUTH2'),
          value: z.object({
            client_id: z.string().min(1),
            code: z.string().min(1),
            code_challenge: z.string().exactOptional(),
            scope: z.string(),
            authorization_method: z.enum(['HEADER', 'BODY']).exactOptional(),
            props: z.record(z.string(), z.any()).exactOptional(),
            type: z.literal('CLOUD_OAUTH2'),
          }),
          scope: z.literal('PLATFORM'),
          projectIds: z.array(z.string()),
          externalId: z.string().exactOptional(),
          preSelectForNewProjects: z.boolean().exactOptional(),
        }),
        z.object({
          displayName: z.string(),
          pieceName: z.string(),
          metadata: z.record(z.string(), z.any()).exactOptional(),
          pieceVersion: z.string().exactOptional(),
          type: z.literal('PLATFORM_OAUTH2'),
          value: z.object({
            client_id: z.string().min(1),
            code: z.string().min(1),
            code_challenge: z.string().exactOptional(),
            scope: z.string(),
            authorization_method: z.enum(['HEADER', 'BODY']).exactOptional(),
            props: z.record(z.string(), z.any()).exactOptional(),
            type: z.literal('PLATFORM_OAUTH2'),
            redirect_url: z.string().min(1),
          }),
          scope: z.literal('PLATFORM'),
          projectIds: z.array(z.string()),
          externalId: z.string().exactOptional(),
          preSelectForNewProjects: z.boolean().exactOptional(),
        }),
        z.object({
          displayName: z.string(),
          pieceName: z.string(),
          metadata: z.record(z.string(), z.any()).exactOptional(),
          pieceVersion: z.string().exactOptional(),
          type: z.literal('BASIC_AUTH'),
          value: z.object({
            username: z.string().min(1),
            password: z.string().min(1),
            type: z.literal('BASIC_AUTH'),
          }),
          scope: z.literal('PLATFORM'),
          projectIds: z.array(z.string()),
          externalId: z.string().exactOptional(),
          preSelectForNewProjects: z.boolean().exactOptional(),
        }),
        z.object({
          displayName: z.string(),
          pieceName: z.string(),
          metadata: z.record(z.string(), z.any()).exactOptional(),
          pieceVersion: z.string().exactOptional(),
          type: z.literal('CUSTOM_AUTH'),
          value: z.object({ type: z.literal('CUSTOM_AUTH'), props: z.record(z.string(), z.any()) }),
          scope: z.literal('PLATFORM'),
          projectIds: z.array(z.string()),
          externalId: z.string().exactOptional(),
          preSelectForNewProjects: z.boolean().exactOptional(),
        }),
        z.object({
          displayName: z.string(),
          pieceName: z.string(),
          metadata: z.record(z.string(), z.any()).exactOptional(),
          pieceVersion: z.string().exactOptional(),
          type: z.literal('NO_AUTH'),
          value: z.object({ type: z.literal('NO_AUTH') }),
          scope: z.literal('PLATFORM'),
          projectIds: z.array(z.string()),
          externalId: z.string().exactOptional(),
          preSelectForNewProjects: z.boolean().exactOptional(),
        }),
      ]),
    )
    .output(AppConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GlobalConnectionsId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        displayName: z.string().min(1),
        projectIds: z.array(z.string()).exactOptional(),
        metadata: z.record(z.string(), z.any()).exactOptional(),
        preSelectForNewProjects: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GlobalConnectionsId: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmbedSubdomainAllowedEmbedOrigins: t.procedure
    .input(EmbeddingInputSchema)
    .output(z.strictObject({ allowedEmbedOrigins: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsConversations: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(20).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentsConversations: t.procedure
    .input(
      z.object({
        title: z.union([z.string(), z.null()]).exactOptional(),
        modelName: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsConversationsId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AgentsConversationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        title: z.union([z.string(), z.null()]).exactOptional(),
        modelName: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AgentsConversationsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AgentsConversationsIdMessages: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AgentsConversationsIdMessages: t.procedure
    .input(
      z.object({
        id: z.string(),
        content: z.string().max(51200),
        files: z
          .array(
            z.object({
              name: z.string().min(1).max(255),
              mimeType: z.enum([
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
              data: z.string().max(13981014),
            }),
          )
          .max(10)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentsToolApprovalsGateId: t.procedure
    .input(z.object({ gateId: z.string(), approved: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PlatformConfigurations: t.procedure
    .input(
      z.object({
        isProductTelemetryEnabled: z.boolean().exactOptional(),
        isInfraSetupTelemetryEnabled: z.boolean().exactOptional(),
        maxBarrierSignals: z.int().min(1).max(10000).exactOptional(),
        aiSpecificModelsVisible: z.boolean().exactOptional(),
        defaultChatModel: z
          .union([
            z.xor([
              z.object({ type: z.literal('tier'), tierId: z.string() }),
              z.object({
                type: z.literal('model'),
                provider: z.enum([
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
                providerConfigId: z.string(),
                modelId: z.string(),
              }),
            ]),
            z.null(),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        platformId: z.string(),
        isProductTelemetryEnabled: z.boolean(),
        isInfraSetupTelemetryEnabled: z.boolean(),
        maxBarrierSignals: z.int().min(1).max(10000),
        aiSpecificModelsVisible: z.boolean(),
        defaultChatModel: z
          .union([
            z.xor([
              z.strictObject({ type: z.literal('tier'), tierId: z.string() }),
              z.strictObject({
                type: z.literal('model'),
                provider: z.enum([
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
                providerConfigId: z.string(),
                modelId: z.string(),
              }),
            ]),
            z.null(),
          ])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiProvidersConfigs: t.procedure
    .output(
      z.array(
        z.object({
          id: z.string(),
          name: z.string(),
          provider: z.enum([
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
          config: z.union([
            z.object({
              apiKeyHeader: z.string(),
              baseUrl: z.string(),
              models: z.array(
                z.object({
                  modelId: z.string(),
                  modelName: z.string(),
                  modelType: z.enum(['image', 'text']),
                }),
              ),
              defaultHeaders: z.record(z.string(), z.string()).exactOptional(),
              apiStyle: z.enum(['chat', 'responses']).exactOptional(),
            }),
            z.object({
              accountId: z.string(),
              gatewayId: z.string(),
              models: z.array(
                z.object({
                  modelId: z.string(),
                  modelName: z.string(),
                  modelType: z.enum(['image', 'text']),
                }),
              ),
              vertexProject: z.string().exactOptional(),
              vertexRegion: z.string().exactOptional(),
            }),
            z.object({ resourceName: z.string(), apiVersion: z.string().exactOptional() }),
            z.object({
              project: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
              region: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
              models: z.array(
                z.object({
                  modelId: z.string(),
                  modelName: z.string(),
                  modelType: z.enum(['image', 'text']),
                }),
              ),
            }),
            z.object({ region: z.string().min(1) }),
            z.object({}),
            z.object({}),
            z.object({}),
            z.object({}),
            z.object({}),
            z.object({}),
            z.object({}),
          ]),
          enabledForChat: z.boolean(),
          modelScope: z.enum(['all', 'selected']),
          modelIds: z.array(z.string()),
          projectScope: z.enum(['all', 'selected', 'except']),
          projectIds: z.array(z.string()),
          status: z.enum(['active', 'out_of_credits', 'rejected', 'unreachable']),
          statusReason: z.union([z.string(), z.null()]),
          statusUpdated: z.union([z.string(), z.null()]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiProvidersConfigsIdModels: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.array(
        z.strictObject({
          id: z.string(),
          name: z.string(),
          type: z.enum(['image', 'text']),
          metadata: z
            .strictObject({
              contextTokens: z.number().exactOptional(),
              maxOutputTokens: z.number().exactOptional(),
              releaseDate: z.string().exactOptional(),
              inputCostPerMillionTokens: z.number().exactOptional(),
              outputCostPerMillionTokens: z.number().exactOptional(),
              cacheReadCostPerMillionTokens: z.number().exactOptional(),
              cacheWriteCostPerMillionTokens: z.number().exactOptional(),
              supportsToolCalling: z.boolean().exactOptional(),
              supportsReasoning: z.boolean().exactOptional(),
              supportsVision: z.boolean().exactOptional(),
            })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiProvidersConfigsIdSuggestedModels: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiProvidersModelOptionsPlatform: t.procedure
    .input(z.object({ surface: z.enum(['flow', 'agent', 'chat']) }))
    .output(
      z.strictObject({
        tiers: z.array(
          z.strictObject({
            id: z.string(),
            name: z.string(),
            emoji: z.string(),
            description: z.union([z.string(), z.null()]).exactOptional(),
            isDefault: z.boolean(),
            isFast: z.boolean(),
            main: z.strictObject({
              provider: z.enum([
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
              modelId: z.string(),
              name: z.string(),
              keyName: z.string(),
              metadata: z
                .strictObject({
                  contextTokens: z.number().exactOptional(),
                  maxOutputTokens: z.number().exactOptional(),
                  releaseDate: z.string().exactOptional(),
                  inputCostPerMillionTokens: z.number().exactOptional(),
                  outputCostPerMillionTokens: z.number().exactOptional(),
                  cacheReadCostPerMillionTokens: z.number().exactOptional(),
                  cacheWriteCostPerMillionTokens: z.number().exactOptional(),
                  supportsToolCalling: z.boolean().exactOptional(),
                  supportsReasoning: z.boolean().exactOptional(),
                  supportsVision: z.boolean().exactOptional(),
                })
                .exactOptional(),
            }),
            fallbacks: z.array(
              z.strictObject({
                provider: z.enum([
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
                modelId: z.string(),
                name: z.string(),
                keyName: z.string(),
                metadata: z
                  .strictObject({
                    contextTokens: z.number().exactOptional(),
                    maxOutputTokens: z.number().exactOptional(),
                    releaseDate: z.string().exactOptional(),
                    inputCostPerMillionTokens: z.number().exactOptional(),
                    outputCostPerMillionTokens: z.number().exactOptional(),
                    cacheReadCostPerMillionTokens: z.number().exactOptional(),
                    cacheWriteCostPerMillionTokens: z.number().exactOptional(),
                    supportsToolCalling: z.boolean().exactOptional(),
                    supportsReasoning: z.boolean().exactOptional(),
                    supportsVision: z.boolean().exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          }),
        ),
        credits: z
          .union([
            z.strictObject({
              providerConfigId: z.string(),
              defaultTierId: z.string(),
              tiers: z.array(
                z.strictObject({
                  id: z.string(),
                  label: z.string(),
                  model: z.strictObject({
                    provider: z.enum([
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
                    modelId: z.string(),
                    name: z.string(),
                    keyName: z.string(),
                    metadata: z
                      .strictObject({
                        contextTokens: z.number().exactOptional(),
                        maxOutputTokens: z.number().exactOptional(),
                        releaseDate: z.string().exactOptional(),
                        inputCostPerMillionTokens: z.number().exactOptional(),
                        outputCostPerMillionTokens: z.number().exactOptional(),
                        cacheReadCostPerMillionTokens: z.number().exactOptional(),
                        cacheWriteCostPerMillionTokens: z.number().exactOptional(),
                        supportsToolCalling: z.boolean().exactOptional(),
                        supportsReasoning: z.boolean().exactOptional(),
                        supportsVision: z.boolean().exactOptional(),
                      })
                      .exactOptional(),
                  }),
                }),
              ),
            }),
            z.null(),
          ])
          .exactOptional(),
        keys: z.array(
          z.strictObject({
            providerConfigId: z.string(),
            provider: z.enum([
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
            name: z.string(),
            models: z.array(
              z.strictObject({
                id: z.string(),
                name: z.string(),
                type: z.enum(['image', 'text']),
                metadata: z
                  .strictObject({
                    contextTokens: z.number().exactOptional(),
                    maxOutputTokens: z.number().exactOptional(),
                    releaseDate: z.string().exactOptional(),
                    inputCostPerMillionTokens: z.number().exactOptional(),
                    outputCostPerMillionTokens: z.number().exactOptional(),
                    cacheReadCostPerMillionTokens: z.number().exactOptional(),
                    cacheWriteCostPerMillionTokens: z.number().exactOptional(),
                    supportsToolCalling: z.boolean().exactOptional(),
                    supportsReasoning: z.boolean().exactOptional(),
                    supportsVision: z.boolean().exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          }),
        ),
        defaultChoice: z
          .union([
            z.xor([
              z.strictObject({ type: z.literal('tier'), tierId: z.string() }),
              z.strictObject({
                type: z.literal('model'),
                provider: z.enum([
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
                providerConfigId: z.string(),
                modelId: z.string(),
              }),
            ]),
            z.null(),
          ])
          .exactOptional(),
        movedTiers: z.record(z.string(), z.string()),
        specificModelsHidden: z.boolean(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AiProviders: t.procedure
    .input(
      z.xor([
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('openai'),
          config: z.object({}),
          auth: z.strictObject({ apiKey: z.string() }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('openrouter'),
          config: z.object({}),
          auth: z.strictObject({ apiKey: z.string() }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('anthropic'),
          config: z.object({}),
          auth: z.strictObject({ apiKey: z.string() }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('azure'),
          config: z.object({ resourceName: z.string(), apiVersion: z.string().exactOptional() }),
          auth: z.strictObject({ apiKey: z.string() }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('google'),
          config: z.object({}),
          auth: z.strictObject({ apiKey: z.string() }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('cloudflare-gateway'),
          config: z.object({
            accountId: z.string(),
            gatewayId: z.string(),
            models: z.array(
              z.object({
                modelId: z.string(),
                modelName: z.string(),
                modelType: z.enum(['image', 'text']),
              }),
            ),
            vertexProject: z.string().exactOptional(),
            vertexRegion: z.string().exactOptional(),
          }),
          auth: z.strictObject({ apiKey: z.string() }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('custom'),
          config: z.object({
            apiKeyHeader: z.string(),
            baseUrl: z.string(),
            models: z.array(
              z.object({
                modelId: z.string(),
                modelName: z.string(),
                modelType: z.enum(['image', 'text']),
              }),
            ),
            defaultHeaders: z.record(z.string(), z.string()).exactOptional(),
            apiStyle: z.enum(['chat', 'responses']).exactOptional(),
          }),
          auth: z.strictObject({ apiKey: z.string() }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('activepieces'),
          config: z.object({}),
          auth: z.strictObject({ apiKey: z.string(), apiKeyHash: z.string() }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('bedrock'),
          config: z.object({ region: z.string().min(1) }),
          auth: z.strictObject({
            accessKeyId: z.string().min(1),
            secretAccessKey: z.string().min(1),
            sessionToken: z.string().exactOptional(),
          }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('vertex'),
          config: z.object({
            project: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
            region: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
            models: z.array(
              z.object({
                modelId: z.string(),
                modelName: z.string(),
                modelType: z.enum(['image', 'text']),
              }),
            ),
          }),
          auth: z.strictObject({ serviceAccountJson: z.string().min(1) }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('mistral'),
          config: z.object({}),
          auth: z.strictObject({ apiKey: z.string() }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('xai'),
          config: z.object({}),
          auth: z.strictObject({ apiKey: z.string() }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('deepseek'),
          config: z.object({}),
          auth: z.strictObject({ apiKey: z.string() }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('zai'),
          config: z.object({}),
          auth: z.strictObject({ apiKey: z.string() }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('qwen'),
          config: z.object({}),
          auth: z.strictObject({ apiKey: z.string() }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('minimax'),
          config: z.object({}),
          auth: z.strictObject({ apiKey: z.string() }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('moonshot'),
          config: z.object({}),
          auth: z.strictObject({ apiKey: z.string() }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('meta'),
          config: z.object({}),
          auth: z.strictObject({ apiKey: z.string() }),
        }),
        z.object({
          displayName: z.string().min(1),
          provider: z.literal('nvidia'),
          config: z.object({}),
          auth: z.strictObject({ apiKey: z.string() }),
        }),
      ]),
    )
    .output(
      z.object({
        id: z.string(),
        name: z.string(),
        provider: z.enum([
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
        config: z.union([
          z.object({
            apiKeyHeader: z.string(),
            baseUrl: z.string(),
            models: z.array(
              z.object({
                modelId: z.string(),
                modelName: z.string(),
                modelType: z.enum(['image', 'text']),
              }),
            ),
            defaultHeaders: z.record(z.string(), z.string()).exactOptional(),
            apiStyle: z.enum(['chat', 'responses']).exactOptional(),
          }),
          z.object({
            accountId: z.string(),
            gatewayId: z.string(),
            models: z.array(
              z.object({
                modelId: z.string(),
                modelName: z.string(),
                modelType: z.enum(['image', 'text']),
              }),
            ),
            vertexProject: z.string().exactOptional(),
            vertexRegion: z.string().exactOptional(),
          }),
          z.object({ resourceName: z.string(), apiVersion: z.string().exactOptional() }),
          z.object({
            project: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
            region: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
            models: z.array(
              z.object({
                modelId: z.string(),
                modelName: z.string(),
                modelType: z.enum(['image', 'text']),
              }),
            ),
          }),
          z.object({ region: z.string().min(1) }),
          z.object({}),
          z.object({}),
          z.object({}),
          z.object({}),
          z.object({}),
          z.object({}),
          z.object({}),
        ]),
        enabledForChat: z.boolean(),
        modelScope: z.enum(['all', 'selected']),
        modelIds: z.array(z.string()),
        projectScope: z.enum(['all', 'selected', 'except']),
        projectIds: z.array(z.string()),
        status: z.enum(['active', 'out_of_credits', 'rejected', 'unreachable']),
        statusReason: z.union([z.string(), z.null()]),
        statusUpdated: z.union([z.string(), z.null()]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AiProvidersIdRecheck: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.strictObject({ status: z.enum(['active', 'out_of_credits', 'rejected', 'unreachable']) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AiProvidersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        displayName: z.string().min(1),
        config: z
          .union([
            z.object({
              apiKeyHeader: z.string(),
              baseUrl: z.string(),
              models: z.array(
                z.object({
                  modelId: z.string(),
                  modelName: z.string(),
                  modelType: z.enum(['image', 'text']),
                }),
              ),
              defaultHeaders: z.record(z.string(), z.string()).exactOptional(),
              apiStyle: z.enum(['chat', 'responses']).exactOptional(),
            }),
            z.object({
              accountId: z.string(),
              gatewayId: z.string(),
              models: z.array(
                z.object({
                  modelId: z.string(),
                  modelName: z.string(),
                  modelType: z.enum(['image', 'text']),
                }),
              ),
              vertexProject: z.string().exactOptional(),
              vertexRegion: z.string().exactOptional(),
            }),
            z.object({ resourceName: z.string(), apiVersion: z.string().exactOptional() }),
            z.object({
              project: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
              region: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
              models: z.array(
                z.object({
                  modelId: z.string(),
                  modelName: z.string(),
                  modelType: z.enum(['image', 'text']),
                }),
              ),
            }),
            z.object({ region: z.string().min(1) }),
            z.object({}),
            z.object({}),
            z.object({}),
            z.object({}),
            z.object({}),
            z.object({}),
            z.object({}),
          ])
          .exactOptional(),
        auth: z
          .union([
            z.strictObject({ apiKey: z.string() }),
            z.strictObject({ apiKey: z.string() }),
            z.strictObject({ apiKey: z.string() }),
            z.strictObject({ apiKey: z.string() }),
            z.strictObject({ apiKey: z.string() }),
            z.strictObject({ apiKey: z.string() }),
            z.strictObject({ apiKey: z.string() }),
            z.strictObject({ apiKey: z.string(), apiKeyHash: z.string() }),
            z.strictObject({
              accessKeyId: z.string().min(1),
              secretAccessKey: z.string().min(1),
              sessionToken: z.string().exactOptional(),
            }),
            z.strictObject({ serviceAccountJson: z.string().min(1) }),
            z.strictObject({ apiKey: z.string() }),
          ])
          .exactOptional(),
        enabledForChat: z.boolean().exactOptional(),
        modelScope: z.enum(['all', 'selected']).exactOptional(),
        modelIds: z.array(z.string()).exactOptional(),
        projectScope: z.enum(['all', 'selected', 'except']).exactOptional(),
        projectIds: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string(),
        name: z.string(),
        provider: z.enum([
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
        config: z.union([
          z.object({
            apiKeyHeader: z.string(),
            baseUrl: z.string(),
            models: z.array(
              z.object({
                modelId: z.string(),
                modelName: z.string(),
                modelType: z.enum(['image', 'text']),
              }),
            ),
            defaultHeaders: z.record(z.string(), z.string()).exactOptional(),
            apiStyle: z.enum(['chat', 'responses']).exactOptional(),
          }),
          z.object({
            accountId: z.string(),
            gatewayId: z.string(),
            models: z.array(
              z.object({
                modelId: z.string(),
                modelName: z.string(),
                modelType: z.enum(['image', 'text']),
              }),
            ),
            vertexProject: z.string().exactOptional(),
            vertexRegion: z.string().exactOptional(),
          }),
          z.object({ resourceName: z.string(), apiVersion: z.string().exactOptional() }),
          z.object({
            project: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
            region: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
            models: z.array(
              z.object({
                modelId: z.string(),
                modelName: z.string(),
                modelType: z.enum(['image', 'text']),
              }),
            ),
          }),
          z.object({ region: z.string().min(1) }),
          z.object({}),
          z.object({}),
          z.object({}),
          z.object({}),
          z.object({}),
          z.object({}),
          z.object({}),
        ]),
        enabledForChat: z.boolean(),
        modelScope: z.enum(['all', 'selected']),
        modelIds: z.array(z.string()),
        projectScope: z.enum(['all', 'selected', 'except']),
        projectIds: z.array(z.string()),
        status: z.enum(['active', 'out_of_credits', 'rejected', 'unreachable']),
        statusReason: z.union([z.string(), z.null()]),
        statusUpdated: z.union([z.string(), z.null()]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AiProvidersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PlatformModelTiersAdmin: t.procedure
    .output(
      z.array(
        z.strictObject({
          id: z.string(),
          created: z.string(),
          updated: z.string(),
          platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
          name: z.string(),
          emoji: z.string(),
          description: z.union([z.string(), z.null()]).exactOptional(),
          position: z.int().min(-9007199254740991).max(9007199254740991),
          entries: z.array(
            z.strictObject({
              configId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
              modelId: z.string().min(1).max(256),
            }),
          ),
          isDefault: z.boolean(),
          isFast: z.boolean(),
          thinkingBudget: z
            .union([z.int().min(-9007199254740991).max(9007199254740991), z.null()])
            .exactOptional(),
          deleted: z.union([z.string(), z.null()]).exactOptional(),
          replacedBy: z.union([z.string().regex(/^[0-9a-zA-Z]{21}$/), z.null()]).exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PlatformModelTiers: t.procedure
    .input(
      z.object({
        name: z.string().min(1).max(40),
        emoji: z
          .string()
          .regex(/^(\p{Extended_Pictographic}|\p{Regional_Indicator})/u)
          .min(1)
          .max(16),
        description: z.union([z.string().max(120), z.null()]).exactOptional(),
        entries: z
          .array(
            z.object({
              configId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
              modelId: z.string().min(1).max(256),
            }),
          )
          .min(1)
          .max(5),
        thinkingBudget: z
          .union([z.int().min(-9007199254740991).max(64000), z.null()])
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        name: z.string(),
        emoji: z.string(),
        description: z.union([z.string(), z.null()]).exactOptional(),
        position: z.int().min(-9007199254740991).max(9007199254740991),
        entries: z.array(
          z.strictObject({
            configId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
            modelId: z.string().min(1).max(256),
          }),
        ),
        isDefault: z.boolean(),
        isFast: z.boolean(),
        thinkingBudget: z
          .union([z.int().min(-9007199254740991).max(9007199254740991), z.null()])
          .exactOptional(),
        deleted: z.union([z.string(), z.null()]).exactOptional(),
        replacedBy: z.union([z.string().regex(/^[0-9a-zA-Z]{21}$/), z.null()]).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PlatformModelTiersReorder: t.procedure
    .input(z.object({ tierIds: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)).min(1) }))
    .output(
      z.array(
        z.strictObject({
          id: z.string(),
          created: z.string(),
          updated: z.string(),
          platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
          name: z.string(),
          emoji: z.string(),
          description: z.union([z.string(), z.null()]).exactOptional(),
          position: z.int().min(-9007199254740991).max(9007199254740991),
          entries: z.array(
            z.strictObject({
              configId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
              modelId: z.string().min(1).max(256),
            }),
          ),
          isDefault: z.boolean(),
          isFast: z.boolean(),
          thinkingBudget: z
            .union([z.int().min(-9007199254740991).max(9007199254740991), z.null()])
            .exactOptional(),
          deleted: z.union([z.string(), z.null()]).exactOptional(),
          replacedBy: z.union([z.string().regex(/^[0-9a-zA-Z]{21}$/), z.null()]).exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PlatformModelTiersId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        name: z.string().min(1).max(40).exactOptional(),
        emoji: z
          .string()
          .regex(/^(\p{Extended_Pictographic}|\p{Regional_Indicator})/u)
          .min(1)
          .max(16)
          .exactOptional(),
        description: z.union([z.string().max(120), z.null()]).exactOptional(),
        entries: z
          .array(
            z.object({
              configId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
              modelId: z.string().min(1).max(256),
            }),
          )
          .min(1)
          .max(5)
          .exactOptional(),
        thinkingBudget: z
          .union([z.int().min(-9007199254740991).max(64000), z.null()])
          .exactOptional(),
        isDefault: z.literal(true).exactOptional(),
        isFast: z.literal(true).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        name: z.string(),
        emoji: z.string(),
        description: z.union([z.string(), z.null()]).exactOptional(),
        position: z.int().min(-9007199254740991).max(9007199254740991),
        entries: z.array(
          z.strictObject({
            configId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
            modelId: z.string().min(1).max(256),
          }),
        ),
        isDefault: z.boolean(),
        isFast: z.boolean(),
        thinkingBudget: z
          .union([z.int().min(-9007199254740991).max(9007199254740991), z.null()])
          .exactOptional(),
        deleted: z.union([z.string(), z.null()]).exactOptional(),
        replacedBy: z.union([z.string().regex(/^[0-9a-zA-Z]{21}$/), z.null()]).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PlatformModelTiersId: t.procedure
    .input(
      z.object({
        replacedBy: z
          .string()
          .regex(/^[0-9a-zA-Z]{21}$/)
          .exactOptional(),
        id: z.string().regex(/^[0-9a-zA-Z]{21}$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiTools: t.procedure
    .output(
      z.array(
        z.strictObject({
          id: z.string(),
          capability: z.enum(['WEB_SEARCH', 'WEB_SCRAPING', 'IMAGE_GENERATION', 'EMBEDDINGS']),
          provider: z.enum(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
          config: z.union([z.record(z.string(), z.any()), z.null()]),
          enabled: z.boolean(),
          hasApiKey: z.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AiTools: t.procedure
    .input(
      z.object({
        capability: z.enum(['WEB_SEARCH', 'WEB_SCRAPING', 'IMAGE_GENERATION', 'EMBEDDINGS']),
        provider: z.enum(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
        auth: z.object({ apiKey: z.string().min(1) }).exactOptional(),
        config: z.record(z.string(), z.any()).exactOptional(),
        enabled: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AiToolsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        provider: z.enum(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']).exactOptional(),
        auth: z.object({ apiKey: z.string().min(1) }).exactOptional(),
        config: z.record(z.string(), z.any()).exactOptional(),
        enabled: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AiToolsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AiUsageOverview: t.procedure
    .input(
      z.object({
        period: z.enum(['1h', '6h', '12h', '24h', '7d', '30d', '90d', 'this-month', 'last-month']),
        scope: z.enum(['all', 'production', 'testing']),
      }),
    )
    .output(
      z.strictObject({
        history: z.strictObject({
          trackingSince: z.union([z.string(), z.null()]),
          hasAnyUsage: z.boolean(),
          coveredDays: z.number(),
          periodDays: z.number(),
          currentCoverage: z.number(),
          comparable: z.boolean(),
        }),
        ranges: z.strictObject({
          current: z.strictObject({ start: z.string(), end: z.string() }),
          previous: z.strictObject({ start: z.string(), end: z.string() }),
        }),
        totals: z.strictObject({
          spendUsd: z.number(),
          previousSpendUsd: z.number(),
          calls: z.number(),
          previousCalls: z.number(),
          tokens: z.number(),
          previousTokens: z.number(),
          cacheShare: z.number(),
          managedCredits: z.number(),
        }),
        series: z.array(
          z.strictObject({
            label: z.string(),
            spendUsd: z.union([z.number(), z.null()]),
            calls: z.union([z.number(), z.null()]),
            tokens: z.union([z.number(), z.null()]),
            previousSpendUsd: z.union([z.number(), z.null()]),
            previousCalls: z.union([z.number(), z.null()]),
            previousTokens: z.union([z.number(), z.null()]),
          }),
        ),
        bySource: z.array(
          z.strictObject({
            source: z.enum(['flow-steps', 'agent-steps', 'agents', 'chat', 'knowledge-base']),
            spendUsd: z.number(),
          }),
        ),
        top: z
          .record(
            z.string(),
            z.array(
              z.strictObject({
                dimension: z.enum(['project', 'flow', 'agent', 'user', 'key', 'model']),
                id: z.string(),
                name: z.union([z.string(), z.null()]),
                parent: z.string().exactOptional(),
                provider: z
                  .enum([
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
                  ])
                  .exactOptional(),
                flowCount: z.number().exactOptional(),
                agentCount: z.number().exactOptional(),
                spendUsd: z.number(),
                previousSpendUsd: z.number(),
                calls: z.number(),
                tokens: z.number(),
                comparable: z.boolean(),
                sharedUsd: z.number().exactOptional(),
                inputPrice: z.number().exactOptional(),
                outputPrice: z.number().exactOptional(),
              }),
            ),
          )
          .refine((val) =>
            Object.keys(val).every((key) =>
              ['project', 'flow', 'agent', 'user', 'key', 'model'].includes(key),
            ),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiUsageItems: t.procedure
    .input(
      z.object({
        period: z.enum(['1h', '6h', '12h', '24h', '7d', '30d', '90d', 'this-month', 'last-month']),
        scope: z.enum(['all', 'production', 'testing']),
        dimension: z.enum(['project', 'flow', 'agent', 'user', 'key', 'model']),
      }),
    )
    .output(
      z.strictObject({
        history: z.strictObject({
          trackingSince: z.union([z.string(), z.null()]),
          hasAnyUsage: z.boolean(),
          coveredDays: z.number(),
          periodDays: z.number(),
          currentCoverage: z.number(),
          comparable: z.boolean(),
        }),
        ranges: z.strictObject({
          current: z.strictObject({ start: z.string(), end: z.string() }),
          previous: z.strictObject({ start: z.string(), end: z.string() }),
        }),
        items: z.array(
          z.strictObject({
            dimension: z.enum(['project', 'flow', 'agent', 'user', 'key', 'model']),
            id: z.string(),
            name: z.union([z.string(), z.null()]),
            parent: z.string().exactOptional(),
            provider: z
              .enum([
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
              ])
              .exactOptional(),
            flowCount: z.number().exactOptional(),
            agentCount: z.number().exactOptional(),
            spendUsd: z.number(),
            previousSpendUsd: z.number(),
            calls: z.number(),
            tokens: z.number(),
            comparable: z.boolean(),
            sharedUsd: z.number().exactOptional(),
            inputPrice: z.number().exactOptional(),
            outputPrice: z.number().exactOptional(),
          }),
        ),
        count: z.number(),
        itemsSpendUsd: z.number(),
        totalSpendUsd: z.number(),
        truncated: z.boolean(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiUsageItemsDimensionId: t.procedure
    .input(
      z.object({
        period: z.enum(['1h', '6h', '12h', '24h', '7d', '30d', '90d', 'this-month', 'last-month']),
        scope: z.enum(['all', 'production', 'testing']),
        dimension: z.enum(['project', 'flow', 'agent', 'user', 'key', 'model']),
        id: z.string().min(1).max(512),
      }),
    )
    .output(
      z.strictObject({
        history: z.strictObject({
          trackingSince: z.union([z.string(), z.null()]),
          hasAnyUsage: z.boolean(),
          coveredDays: z.number(),
          periodDays: z.number(),
          currentCoverage: z.number(),
          comparable: z.boolean(),
        }),
        ranges: z.strictObject({
          current: z.strictObject({ start: z.string(), end: z.string() }),
          previous: z.strictObject({ start: z.string(), end: z.string() }),
        }),
        item: z.strictObject({
          dimension: z.enum(['project', 'flow', 'agent', 'user', 'key', 'model']),
          id: z.string(),
          name: z.union([z.string(), z.null()]),
          parent: z.string().exactOptional(),
          provider: z
            .enum([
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
            ])
            .exactOptional(),
          flowCount: z.number().exactOptional(),
          agentCount: z.number().exactOptional(),
          spendUsd: z.number(),
          previousSpendUsd: z.number(),
          calls: z.number(),
          tokens: z.number(),
          comparable: z.boolean(),
          sharedUsd: z.number().exactOptional(),
          inputPrice: z.number().exactOptional(),
          outputPrice: z.number().exactOptional(),
        }),
        series: z.array(
          z.strictObject({
            label: z.string(),
            spendUsd: z.union([z.number(), z.null()]),
            calls: z.union([z.number(), z.null()]),
            tokens: z.union([z.number(), z.null()]),
            previousSpendUsd: z.union([z.number(), z.null()]),
            previousCalls: z.union([z.number(), z.null()]),
            previousTokens: z.union([z.number(), z.null()]),
          }),
        ),
        related: z
          .record(
            z.string(),
            z.array(
              z.strictObject({
                dimension: z.enum(['project', 'flow', 'agent', 'user', 'key', 'model']),
                id: z.string(),
                name: z.union([z.string(), z.null()]),
                parent: z.string().exactOptional(),
                provider: z
                  .enum([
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
                  ])
                  .exactOptional(),
                flowCount: z.number().exactOptional(),
                agentCount: z.number().exactOptional(),
                spendUsd: z.number(),
                previousSpendUsd: z.number(),
                calls: z.number(),
                tokens: z.number(),
                comparable: z.boolean(),
                sharedUsd: z.number().exactOptional(),
                inputPrice: z.number().exactOptional(),
                outputPrice: z.number().exactOptional(),
              }),
            ),
          )
          .refine((val) =>
            Object.keys(val).every((key) =>
              ['project', 'flow', 'agent', 'user', 'key', 'model'].includes(key),
            ),
          ),
        bySource: z
          .array(
            z.strictObject({
              source: z.enum(['flow-steps', 'agent-steps', 'agents', 'chat', 'knowledge-base']),
              spendUsd: z.number(),
            }),
          )
          .exactOptional(),
        runs: z.number().exactOptional(),
        reportedUsd: z.number().exactOptional(),
        estimatedUsd: z.number().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
