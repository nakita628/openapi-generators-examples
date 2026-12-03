import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Folders: t.procedure
    .input(
      v.object({
        limit: v.optional(v.number()),
        cursor: v.optional(v.string()),
        projectId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Folders: t.procedure
    .input(v.object({ displayName: v.string(), projectId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FoldersId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1FoldersId: t.procedure
    .input(v.object({ id: v.string(), displayName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FoldersId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Flows: t.procedure
    .input(
      v.object({
        folderId: v.optional(v.string()),
        limit: v.optional(v.number()),
        cursor: v.optional(v.string()),
        status: v.optional(v.array(v.picklist(['ENABLED', 'DISABLED']))),
        projectId: v.string(),
        name: v.optional(v.string()),
        agentExternalIds: v.optional(v.array(v.string())),
        versionState: v.optional(v.picklist(['LOCKED', 'DRAFT'])),
        connectionExternalIds: v.optional(v.array(v.string())),
        externalIds: v.optional(v.array(v.string())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Flows: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsId: t.procedure
    .input(
      v.object({
        versionId: v.optional(v.string()),
        id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        body: v.union([
          v.pipe(
            v.object({
              type: v.literal('MOVE_ACTION'),
              request: v.object({
                name: v.string(),
                newParentStep: v.string(),
                stepLocationRelativeToNewParent: v.optional(
                  v.picklist(['AFTER', 'INSIDE_LOOP', 'INSIDE_BRANCH']),
                ),
                branchIndex: v.optional(v.number()),
              }),
            }),
            v.description('Move Action'),
          ),
          v.pipe(
            v.object({
              type: v.literal('CHANGE_STATUS'),
              request: v.object({ status: v.picklist(['ENABLED', 'DISABLED']) }),
            }),
            v.description('Change Status'),
          ),
          v.pipe(
            v.object({
              type: v.literal('LOCK_AND_PUBLISH'),
              request: v.partial(v.object({ status: v.picklist(['ENABLED', 'DISABLED']) })),
            }),
            v.description('Lock and Publish'),
          ),
          v.pipe(
            v.object({
              type: v.literal('USE_AS_DRAFT'),
              request: v.object({ versionId: v.string() }),
            }),
            v.description('Copy as Draft'),
          ),
          v.pipe(
            v.object({ type: v.literal('LOCK_FLOW'), request: v.partial(v.object({})) }),
            v.description('Lock Flow'),
          ),
          v.pipe(
            v.object({
              type: v.literal('IMPORT_FLOW'),
              request: v.object({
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
                schemaVersion: v.optional(v.union([v.string(), v.null()])),
                notes: v.optional(
                  v.union([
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
                    v.null(),
                  ]),
                ),
              }),
            }),
            v.description('Import Flow'),
          ),
          v.pipe(
            v.object({
              type: v.literal('CHANGE_NAME'),
              request: v.object({ displayName: v.string() }),
            }),
            v.description('Change Name'),
          ),
          v.pipe(
            v.object({
              type: v.literal('DELETE_ACTION'),
              request: v.object({ names: v.array(v.string()) }),
            }),
            v.description('Delete Action'),
          ),
          v.pipe(
            v.object({
              type: v.literal('UPDATE_ACTION'),
              request: v.union([
                v.intersect([
                  v.object({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    skip: v.optional(v.boolean()),
                    type: v.literal('CODE'),
                  }),
                  v.object({
                    settings: v.object({
                      customLogoUrl: v.optional(v.string()),
                      sourceCode: v.object({ packageJson: v.string(), code: v.string() }),
                      input: v.record(v.string(), v.any()),
                      errorHandlingOptions: v.optional(
                        v.partial(
                          v.object({
                            continueOnFailure: v.partial(v.object({ value: v.boolean() })),
                            retryOnFailure: v.partial(v.object({ value: v.boolean() })),
                          }),
                        ),
                      ),
                    }),
                  }),
                ]),
                v.intersect([
                  v.object({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    skip: v.optional(v.boolean()),
                    type: v.literal('LOOP_ON_ITEMS'),
                  }),
                  v.object({
                    settings: v.object({
                      customLogoUrl: v.optional(v.string()),
                      items: v.string(),
                    }),
                  }),
                ]),
                v.intersect([
                  v.object({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    skip: v.optional(v.boolean()),
                    type: v.literal('PIECE'),
                  }),
                  v.object({
                    settings: v.object({
                      customLogoUrl: v.optional(v.string()),
                      propertySettings: v.record(
                        v.string(),
                        v.object({
                          type: v.picklist(['MANUAL', 'DYNAMIC']),
                          schema: v.optional(v.any()),
                        }),
                      ),
                      pieceName: v.string(),
                      pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
                      actionName: v.optional(v.string()),
                      input: v.record(v.string(), v.any()),
                      errorHandlingOptions: v.optional(
                        v.partial(
                          v.object({
                            continueOnFailure: v.partial(v.object({ value: v.boolean() })),
                            retryOnFailure: v.partial(v.object({ value: v.boolean() })),
                          }),
                        ),
                      ),
                    }),
                  }),
                ]),
                v.intersect([
                  v.object({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    skip: v.optional(v.boolean()),
                    type: v.literal('ROUTER'),
                  }),
                  v.object({
                    settings: v.object({
                      customLogoUrl: v.optional(v.string()),
                      branches: v.array(
                        v.union([
                          v.object({
                            conditions: v.array(
                              v.array(
                                v.union([
                                  v.object({
                                    firstValue: v.string(),
                                    secondValue: v.string(),
                                    caseSensitive: v.optional(v.boolean()),
                                    operator: v.optional(
                                      v.union([
                                        v.literal('TEXT_CONTAINS'),
                                        v.literal('TEXT_DOES_NOT_CONTAIN'),
                                        v.literal('TEXT_EXACTLY_MATCHES'),
                                        v.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                        v.literal('TEXT_START_WITH'),
                                        v.literal('TEXT_DOES_NOT_START_WITH'),
                                        v.literal('TEXT_ENDS_WITH'),
                                        v.literal('TEXT_DOES_NOT_END_WITH'),
                                        v.literal('LIST_CONTAINS'),
                                        v.literal('LIST_DOES_NOT_CONTAIN'),
                                      ]),
                                    ),
                                  }),
                                  v.object({
                                    firstValue: v.string(),
                                    secondValue: v.string(),
                                    operator: v.optional(
                                      v.union([
                                        v.literal('NUMBER_IS_GREATER_THAN'),
                                        v.literal('NUMBER_IS_LESS_THAN'),
                                        v.literal('NUMBER_IS_EQUAL_TO'),
                                      ]),
                                    ),
                                  }),
                                  v.object({
                                    firstValue: v.string(),
                                    secondValue: v.string(),
                                    operator: v.optional(
                                      v.union([
                                        v.literal('DATE_IS_BEFORE'),
                                        v.literal('DATE_IS_EQUAL'),
                                        v.literal('DATE_IS_AFTER'),
                                      ]),
                                    ),
                                  }),
                                  v.object({
                                    firstValue: v.string(),
                                    operator: v.optional(
                                      v.union([
                                        v.literal('EXISTS'),
                                        v.literal('DOES_NOT_EXIST'),
                                        v.literal('BOOLEAN_IS_TRUE'),
                                        v.literal('BOOLEAN_IS_FALSE'),
                                        v.literal('LIST_IS_EMPTY'),
                                        v.literal('LIST_IS_NOT_EMPTY'),
                                      ]),
                                    ),
                                  }),
                                ]),
                              ),
                            ),
                            branchType: v.literal('CONDITION'),
                            branchName: v.string(),
                          }),
                          v.object({ branchType: v.literal('FALLBACK'), branchName: v.string() }),
                        ]),
                      ),
                      executionType: v.picklist(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                    }),
                  }),
                ]),
              ]),
            }),
            v.description('Update Action'),
          ),
          v.pipe(
            v.object({
              type: v.literal('ADD_ACTION'),
              request: v.object({
                parentStep: v.string(),
                stepLocationRelativeToParent: v.optional(
                  v.picklist(['AFTER', 'INSIDE_LOOP', 'INSIDE_BRANCH']),
                ),
                branchIndex: v.optional(v.number()),
                action: v.union([
                  v.intersect([
                    v.object({
                      name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                      valid: v.boolean(),
                      displayName: v.string(),
                      skip: v.optional(v.boolean()),
                      type: v.literal('CODE'),
                    }),
                    v.object({
                      settings: v.object({
                        customLogoUrl: v.optional(v.string()),
                        sourceCode: v.object({ packageJson: v.string(), code: v.string() }),
                        input: v.record(v.string(), v.any()),
                        errorHandlingOptions: v.optional(
                          v.partial(
                            v.object({
                              continueOnFailure: v.partial(v.object({ value: v.boolean() })),
                              retryOnFailure: v.partial(v.object({ value: v.boolean() })),
                            }),
                          ),
                        ),
                      }),
                    }),
                  ]),
                  v.intersect([
                    v.object({
                      name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                      valid: v.boolean(),
                      displayName: v.string(),
                      skip: v.optional(v.boolean()),
                      type: v.literal('LOOP_ON_ITEMS'),
                    }),
                    v.object({
                      settings: v.object({
                        customLogoUrl: v.optional(v.string()),
                        items: v.string(),
                      }),
                    }),
                  ]),
                  v.intersect([
                    v.object({
                      name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                      valid: v.boolean(),
                      displayName: v.string(),
                      skip: v.optional(v.boolean()),
                      type: v.literal('PIECE'),
                    }),
                    v.object({
                      settings: v.object({
                        customLogoUrl: v.optional(v.string()),
                        propertySettings: v.record(
                          v.string(),
                          v.object({
                            type: v.picklist(['MANUAL', 'DYNAMIC']),
                            schema: v.optional(v.any()),
                          }),
                        ),
                        pieceName: v.string(),
                        pieceVersion: v.pipe(
                          v.string(),
                          v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                        ),
                        actionName: v.optional(v.string()),
                        input: v.record(v.string(), v.any()),
                        errorHandlingOptions: v.optional(
                          v.partial(
                            v.object({
                              continueOnFailure: v.partial(v.object({ value: v.boolean() })),
                              retryOnFailure: v.partial(v.object({ value: v.boolean() })),
                            }),
                          ),
                        ),
                      }),
                    }),
                  ]),
                  v.intersect([
                    v.object({
                      name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                      valid: v.boolean(),
                      displayName: v.string(),
                      skip: v.optional(v.boolean()),
                      type: v.literal('ROUTER'),
                    }),
                    v.object({
                      settings: v.object({
                        customLogoUrl: v.optional(v.string()),
                        branches: v.array(
                          v.union([
                            v.object({
                              conditions: v.array(
                                v.array(
                                  v.union([
                                    v.object({
                                      firstValue: v.string(),
                                      secondValue: v.string(),
                                      caseSensitive: v.optional(v.boolean()),
                                      operator: v.optional(
                                        v.union([
                                          v.literal('TEXT_CONTAINS'),
                                          v.literal('TEXT_DOES_NOT_CONTAIN'),
                                          v.literal('TEXT_EXACTLY_MATCHES'),
                                          v.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                          v.literal('TEXT_START_WITH'),
                                          v.literal('TEXT_DOES_NOT_START_WITH'),
                                          v.literal('TEXT_ENDS_WITH'),
                                          v.literal('TEXT_DOES_NOT_END_WITH'),
                                          v.literal('LIST_CONTAINS'),
                                          v.literal('LIST_DOES_NOT_CONTAIN'),
                                        ]),
                                      ),
                                    }),
                                    v.object({
                                      firstValue: v.string(),
                                      secondValue: v.string(),
                                      operator: v.optional(
                                        v.union([
                                          v.literal('NUMBER_IS_GREATER_THAN'),
                                          v.literal('NUMBER_IS_LESS_THAN'),
                                          v.literal('NUMBER_IS_EQUAL_TO'),
                                        ]),
                                      ),
                                    }),
                                    v.object({
                                      firstValue: v.string(),
                                      secondValue: v.string(),
                                      operator: v.optional(
                                        v.union([
                                          v.literal('DATE_IS_BEFORE'),
                                          v.literal('DATE_IS_EQUAL'),
                                          v.literal('DATE_IS_AFTER'),
                                        ]),
                                      ),
                                    }),
                                    v.object({
                                      firstValue: v.string(),
                                      operator: v.optional(
                                        v.union([
                                          v.literal('EXISTS'),
                                          v.literal('DOES_NOT_EXIST'),
                                          v.literal('BOOLEAN_IS_TRUE'),
                                          v.literal('BOOLEAN_IS_FALSE'),
                                          v.literal('LIST_IS_EMPTY'),
                                          v.literal('LIST_IS_NOT_EMPTY'),
                                        ]),
                                      ),
                                    }),
                                  ]),
                                ),
                              ),
                              branchType: v.literal('CONDITION'),
                              branchName: v.string(),
                            }),
                            v.object({ branchType: v.literal('FALLBACK'), branchName: v.string() }),
                          ]),
                        ),
                        executionType: v.picklist(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                      }),
                    }),
                  ]),
                ]),
              }),
            }),
            v.description('Add Action'),
          ),
          v.pipe(
            v.object({
              type: v.literal('UPDATE_TRIGGER'),
              request: v.union([
                v.object({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  nextAction: v.optional(v.any()),
                  type: v.literal('EMPTY'),
                  settings: v.any(),
                }),
                v.intersect([
                  v.object({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    nextAction: v.optional(v.any()),
                    type: v.literal('PIECE_TRIGGER'),
                  }),
                  v.object({
                    settings: v.object({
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
                ]),
              ]),
            }),
            v.description('Update Trigger'),
          ),
          v.pipe(
            v.object({
              type: v.literal('CHANGE_FOLDER'),
              request: v.partial(v.object({ folderId: v.union([v.string(), v.null()]) })),
            }),
            v.description('Change Folder'),
          ),
          v.pipe(
            v.object({
              type: v.literal('DUPLICATE_ACTION'),
              request: v.object({ stepName: v.string() }),
            }),
            v.description('Duplicate Action'),
          ),
          v.pipe(
            v.object({
              type: v.literal('DELETE_BRANCH'),
              request: v.object({ branchIndex: v.number(), stepName: v.string() }),
            }),
            v.description('Delete Branch'),
          ),
          v.pipe(
            v.object({
              type: v.literal('ADD_BRANCH'),
              request: v.object({
                branchIndex: v.number(),
                stepName: v.string(),
                conditions: v.optional(
                  v.array(
                    v.array(
                      v.union([
                        v.object({
                          firstValue: v.string(),
                          secondValue: v.string(),
                          caseSensitive: v.optional(v.boolean()),
                          operator: v.optional(
                            v.union([
                              v.literal('TEXT_CONTAINS'),
                              v.literal('TEXT_DOES_NOT_CONTAIN'),
                              v.literal('TEXT_EXACTLY_MATCHES'),
                              v.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                              v.literal('TEXT_START_WITH'),
                              v.literal('TEXT_DOES_NOT_START_WITH'),
                              v.literal('TEXT_ENDS_WITH'),
                              v.literal('TEXT_DOES_NOT_END_WITH'),
                              v.literal('LIST_CONTAINS'),
                              v.literal('LIST_DOES_NOT_CONTAIN'),
                            ]),
                          ),
                        }),
                        v.object({
                          firstValue: v.string(),
                          secondValue: v.string(),
                          operator: v.optional(
                            v.union([
                              v.literal('NUMBER_IS_GREATER_THAN'),
                              v.literal('NUMBER_IS_LESS_THAN'),
                              v.literal('NUMBER_IS_EQUAL_TO'),
                            ]),
                          ),
                        }),
                        v.object({
                          firstValue: v.string(),
                          secondValue: v.string(),
                          operator: v.optional(
                            v.union([
                              v.literal('DATE_IS_BEFORE'),
                              v.literal('DATE_IS_EQUAL'),
                              v.literal('DATE_IS_AFTER'),
                            ]),
                          ),
                        }),
                        v.object({
                          firstValue: v.string(),
                          operator: v.optional(
                            v.union([
                              v.literal('EXISTS'),
                              v.literal('DOES_NOT_EXIST'),
                              v.literal('BOOLEAN_IS_TRUE'),
                              v.literal('BOOLEAN_IS_FALSE'),
                              v.literal('LIST_IS_EMPTY'),
                              v.literal('LIST_IS_NOT_EMPTY'),
                            ]),
                          ),
                        }),
                      ]),
                    ),
                  ),
                ),
                branchName: v.string(),
              }),
            }),
            v.description('Add Branch'),
          ),
          v.pipe(
            v.object({
              type: v.literal('DUPLICATE_BRANCH'),
              request: v.object({ branchIndex: v.number(), stepName: v.string() }),
            }),
            v.description('Duplicate Branch'),
          ),
          v.pipe(
            v.object({
              type: v.literal('SET_SKIP_ACTION'),
              request: v.object({ names: v.array(v.string()), skip: v.boolean() }),
            }),
            v.description('Skip Action'),
          ),
          v.pipe(
            v.object({
              type: v.literal('UPDATE_METADATA'),
              request: v.partial(
                v.object({ metadata: v.union([v.record(v.string(), v.any()), v.null()]) }),
              ),
            }),
            v.description('Update Metadata'),
          ),
          v.object({
            type: v.literal('MOVE_BRANCH'),
            request: v.object({
              sourceBranchIndex: v.number(),
              targetBranchIndex: v.number(),
              stepName: v.string(),
            }),
          }),
          v.object({
            type: v.literal('SAVE_SAMPLE_DATA'),
            request: v.object({
              stepName: v.string(),
              payload: v.any(),
              type: v.picklist(['INPUT', 'OUTPUT']),
            }),
          }),
          v.pipe(
            v.object({
              type: v.literal('UPDATE_MINUTES_SAVED'),
              request: v.partial(v.object({ timeSavedPerRun: v.union([v.number(), v.null()]) })),
            }),
            v.description('Update Minutes Saved'),
          ),
          v.pipe(
            v.object({
              type: v.literal('UPDATE_OWNER'),
              request: v.object({ ownerId: v.string() }),
            }),
            v.description('Update Owner'),
          ),
          v.pipe(
            v.object({
              type: v.literal('UPDATE_NOTE'),
              request: v.object({
                id: v.string(),
                content: v.string(),
                ownerId: v.optional(v.union([v.string(), v.null()])),
                color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                position: v.object({ x: v.number(), y: v.number() }),
                size: v.object({ width: v.number(), height: v.number() }),
              }),
            }),
            v.description('Update Note'),
          ),
          v.pipe(
            v.object({ type: v.literal('DELETE_NOTE'), request: v.object({ id: v.string() }) }),
            v.description('Delete Note'),
          ),
          v.pipe(
            v.object({
              type: v.literal('ADD_NOTE'),
              request: v.object({
                id: v.string(),
                content: v.string(),
                color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                position: v.object({ x: v.number(), y: v.number() }),
                size: v.object({ width: v.number(), height: v.number() }),
              }),
            }),
            v.description('Add Note'),
          ),
          v.pipe(
            v.object({
              type: v.literal('UPDATE_SAMPLE_DATA_INFO'),
              request: v.object({
                stepName: v.string(),
                sampleDataSettings: v.optional(
                  v.union([
                    v.partial(
                      v.object({ sampleDataFileId: v.string(), sampleDataInputFileId: v.string() }),
                    ),
                    v.null(),
                  ]),
                ),
              }),
            }),
            v.description('Update Sample Data Info'),
          ),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FlowsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
    .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsIdTemplate: t.procedure
    .input(
      v.object({
        versionId: v.optional(v.string()),
        id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SampleDataTestStep: t.procedure
    .input(v.object({ projectId: v.string(), flowVersionId: v.string(), stepName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SampleData: t.procedure
    .input(
      v.object({
        flowId: v.string(),
        flowVersionId: v.string(),
        stepName: v.string(),
        projectId: v.string(),
        type: v.picklist(['INPUT', 'OUTPUT']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowRuns: t.procedure
    .input(
      v.object({
        flowId: v.optional(v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)))),
        tags: v.optional(v.array(v.string())),
        status: v.optional(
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
        limit: v.optional(v.number()),
        cursor: v.optional(v.string()),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
        projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        failedStepName: v.optional(v.string()),
        flowRunIds: v.optional(v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)))),
        includeArchived: v.boolean(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowRunsCountByStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowRunsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
    .output(FlowRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowRunsCancel: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppConnections: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        projectId: v.string(),
        scope: v.optional(v.picklist(['PROJECT', 'PLATFORM'])),
        pieceName: v.optional(v.array(v.string())),
        displayName: v.optional(v.string()),
        status: v.optional(v.array(v.picklist(['ACTIVE', 'MISSING', 'ERROR']))),
        limit: v.optional(v.number()),
      }),
    )
    .output(
      v.strictObject({
        data: v.array(AppConnectionSchema),
        next: v.optional(v.union([v.string(), v.null()])),
        previous: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppConnections: t.procedure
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
            value: v.object({
              type: v.literal('CUSTOM_AUTH'),
              props: v.record(v.string(), v.any()),
            }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppConnectionsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
    .output(AppConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppConnectionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        metadata: v.optional(v.record(v.string(), v.any())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppConnectionsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
    .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppConnectionsOwners: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppConnectionsReplace: t.procedure
    .input(
      v.object({
        sourceAppConnectionId: v.string(),
        targetAppConnectionId: v.string(),
        projectId: v.string(),
      }),
    )
    .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppConnectionsOauth2AuthorizationUrl: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Variables: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(v.number()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Variables: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]+$/), v.minCodePoints(1)),
        value: v.pipe(v.string(), v.minCodePoints(1)),
        metadata: v.optional(v.record(v.string(), v.any())),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VariablesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        value: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        metadata: v.optional(v.record(v.string(), v.any())),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VariablesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
    .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PlatformsId: t.procedure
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
              record: v.strictObject({
                type: v.literal('TXT'),
                name: v.string(),
                value: v.string(),
              }),
              createdAt: v.string(),
            }),
            v.null(),
          ]),
        ),
        emailAuthEnabled: v.boolean(),
        pinnedPieces: v.array(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdMcpServer: t.procedure
    .input(v.object({ projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdMcpServer: t.procedure
    .input(
      v.object({
        projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        disabledTools: v.optional(v.array(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdMcpServerRotate: t.procedure
    .input(v.object({ projectId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1McpServer: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1McpServer: t.procedure
    .input(v.partial(v.object({ disabledTools: v.array(v.string()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1McpServerRotate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1McpOauthApprove: t.procedure
    .input(v.object({ authRequestId: v.string(), projectId: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdAgentToolsMcpValidate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Users: t.procedure
    .input(v.partial(v.object({ cursor: v.string(), limit: v.number(), externalId: v.string() })))
    .output(
      v.strictObject({
        data: v.array(UserSchema),
        next: v.optional(v.union([v.string(), v.null()])),
        previous: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        status: v.optional(v.picklist(['ACTIVE', 'INACTIVE'])),
        platformRole: v.optional(v.picklist(['ADMIN', 'MEMBER', 'OPERATOR'])),
        externalId: v.optional(v.string()),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
    .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserInvitations: t.procedure
    .input(
      v.object({
        limit: v.optional(v.number()),
        cursor: v.optional(v.string()),
        type: v.picklist(['PLATFORM', 'PROJECT']),
        projectId: v.optional(v.union([v.string(), v.null()])),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserInvitations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UserInvitationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkerMachinesQueueMetrics: t.procedure
    .output(
      v.strictObject({
        queues: v.array(
          v.strictObject({ name: v.string(), waiting: v.number(), active: v.number() }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TablesId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TablesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.string()),
        trigger: v.optional(v.picklist(['ON_NEW_RECORD', 'ON_UPDATE_RECORD'])),
        status: v.optional(v.picklist(['ENABLED', 'DISABLED'])),
        folderId: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TablesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
    .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tables: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        limit: v.optional(v.number()),
        cursor: v.optional(v.string()),
        name: v.optional(v.string()),
        externalIds: v.optional(v.array(v.string())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TablesIdTemplate: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TablesCount: t.procedure
    .input(v.object({ projectId: v.string(), folderId: v.optional(v.string()) }))
    .output(v.number())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TablesIdExport: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.strictObject({
        fields: v.array(v.strictObject({ id: v.string(), name: v.string() })),
        rows: v.array(v.record(v.string(), v.string())),
        name: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TablesIdWebhooks: t.procedure
    .input(
      v.object({
        id: v.string(),
        events: v.array(v.picklist(['RECORD_CREATED', 'RECORD_UPDATED', 'RECORD_DELETED'])),
        webhookUrl: v.string(),
        flowId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TablesIdWebhooksWebhookId: t.procedure
    .input(v.object({ id: v.string(), webhookId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TablesIdClear: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
    .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RecordsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Records: t.procedure
    .input(
      v.object({
        tableId: v.string(),
        limit: v.optional(v.number()),
        cursor: v.optional(v.string()),
        filters: v.optional(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Records: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KnowledgeBaseFiles: t.procedure.input(v.object({ projectId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1KnowledgeBaseFiles: t.procedure
    .input(v.object({ fileId: v.string(), displayName: v.string() }))
    .output(v.strictObject({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1KnowledgeBaseFilesUpload: t.procedure
    .input(v.object({ projectId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1KnowledgeBaseFilesId: t.procedure
    .input(v.object({ projectId: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KnowledgeBaseFilesIdChunksCount: t.procedure
    .input(v.object({ id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1KnowledgeBaseFilesIdExtractChunks: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1KnowledgeBaseFilesIdStoreChunks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KnowledgeBaseFilesIdChunks: t.procedure
    .input(v.object({ embedded: v.optional(v.picklist(['true', 'false'])), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1KnowledgeBaseFilesSearch: t.procedure
    .input(
      v.object({
        knowledgeBaseFileIds: v.array(v.string()),
        queryEmbedding: v.pipe(v.array(v.number()), v.length(768)),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 5),
        similarityThreshold: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TemplatesId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TemplatesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TemplatesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TemplatesCategories: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Templates: t.procedure
    .input(
      v.partial(
        v.object({
          type: v.picklist(['OFFICIAL', 'SHARED', 'CUSTOM']),
          pieces: v.array(v.string()),
          tags: v.array(v.string()),
          search: v.string(),
          category: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Templates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Projects: t.procedure
    .input(
      v.partial(
        v.object({
          externalId: v.string(),
          externalUserId: v.string(),
          limit: v.number(),
          cursor: v.string(),
          displayName: v.string(),
          types: v.array(v.picklist(['TEAM', 'PERSONAL'])),
        }),
      ),
    )
    .output(
      v.strictObject({
        data: v.array(ProjectSchema),
        next: v.optional(v.union([v.string(), v.null()])),
        previous: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Projects: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProjectMembers: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        projectRoleId: v.optional(v.string()),
        cursor: v.optional(v.string()),
        limit: v.optional(v.number()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectMembersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Pieces: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GitRepos: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventDestinations: t.procedure
    .input(v.partial(v.object({ cursor: v.string(), limit: v.number() })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectRolesIdProjectMembers: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(v.number()),
        id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectReleases: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GlobalConnections: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.string(),
          scope: v.picklist(['PROJECT', 'PLATFORM']),
          pieceName: v.array(v.string()),
          displayName: v.string(),
          status: v.array(v.picklist(['ACTIVE', 'MISSING', 'ERROR'])),
          limit: v.number(),
        }),
      ),
    )
    .output(
      v.strictObject({
        data: v.array(AppConnectionSchema),
        next: v.optional(v.union([v.string(), v.null()])),
        previous: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GlobalConnections: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GlobalConnectionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        projectIds: v.optional(v.array(v.string())),
        metadata: v.optional(v.record(v.string(), v.any())),
        preSelectForNewProjects: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GlobalConnectionsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }))
    .output(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmbedSubdomainAllowedEmbedOrigins: t.procedure
    .input(EmbeddingInputSchema)
    .output(v.strictObject({ allowedEmbedOrigins: v.array(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsConversations: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentsConversations: t.procedure
    .input(
      v.partial(
        v.object({
          title: v.union([v.string(), v.null()]),
          modelName: v.union([v.string(), v.null()]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsConversationsId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AgentsConversationsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        title: v.optional(v.union([v.string(), v.null()])),
        modelName: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AgentsConversationsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AgentsConversationsIdMessages: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AgentsConversationsIdMessages: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentsToolApprovalsGateId: t.procedure
    .input(v.object({ gateId: v.string(), approved: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PlatformConfigurations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiProvidersConfigs: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiProvidersConfigsIdModels: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiProvidersConfigsIdSuggestedModels: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiProvidersModelOptionsPlatform: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AiProviders: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AiProvidersIdRecheck: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.strictObject({
        status: v.picklist(['active', 'out_of_credits', 'rejected', 'unreachable']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AiProvidersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AiProvidersId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PlatformModelTiersAdmin: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PlatformModelTiers: t.procedure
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
        replacedBy: v.optional(
          v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PlatformModelTiersReorder: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PlatformModelTiersId: t.procedure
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
        replacedBy: v.optional(
          v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PlatformModelTiersId: t.procedure
    .input(
      v.object({
        replacedBy: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))),
        id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiTools: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AiTools: t.procedure
    .input(
      v.object({
        capability: v.picklist(['WEB_SEARCH', 'WEB_SCRAPING', 'IMAGE_GENERATION', 'EMBEDDINGS']),
        provider: v.picklist(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
        auth: v.optional(v.object({ apiKey: v.pipe(v.string(), v.minCodePoints(1)) })),
        config: v.optional(v.record(v.string(), v.any())),
        enabled: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AiToolsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        provider: v.optional(v.picklist(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider'])),
        auth: v.optional(v.object({ apiKey: v.pipe(v.string(), v.minCodePoints(1)) })),
        config: v.optional(v.record(v.string(), v.any())),
        enabled: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AiToolsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AiUsageOverview: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiUsageItems: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiUsageItemsDimensionId: t.procedure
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
        id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
