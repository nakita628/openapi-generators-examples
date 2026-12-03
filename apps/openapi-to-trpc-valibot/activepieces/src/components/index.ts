import * as v from 'valibot'

export const UserSchema = v.strictObject({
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
})

export type UserSchema = v.InferOutput<typeof UserSchema>

export const AppConnectionSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  externalId: v.string(),
  displayName: v.string(),
  type: v.picklist([
    'OAUTH2',
    'PLATFORM_OAUTH2',
    'CLOUD_OAUTH2',
    'SECRET_TEXT',
    'BASIC_AUTH',
    'CUSTOM_AUTH',
    'NO_AUTH',
  ]),
  pieceName: v.string(),
  projectIds: v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))),
  platformId: v.optional(v.union([v.string(), v.null()])),
  scope: v.picklist(['PROJECT', 'PLATFORM']),
  status: v.picklist(['ACTIVE', 'MISSING', 'ERROR']),
  ownerId: v.optional(v.union([v.string(), v.null()])),
  owner: v.optional(v.union([UserSchema, v.null()])),
  metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
  flowIds: v.optional(
    v.union([v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))), v.null()]),
  ),
  pieceVersion: v.string(),
  preSelectForNewProjects: v.boolean(),
  usingSecretManager: v.boolean(),
})

export type AppConnectionSchema = v.InferOutput<typeof AppConnectionSchema>

export const GlobalConnectionSchema = AppConnectionSchema

export type GlobalConnectionSchema = v.InferOutput<typeof GlobalConnectionSchema>

export const FlowCreatedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.created'),
  data: v.object({
    flow: v.object({
      id: v.string(),
      externalId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(
      v.object({
        displayName: v.string(),
        externalId: v.optional(v.union([v.string(), v.null()])),
      }),
    ),
  }),
})

export type FlowCreatedInputSchema = v.InferOutput<typeof FlowCreatedInputSchema>

export const FlowUpdatedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.updated'),
  data: v.object({
    flow: v.object({
      id: v.string(),
      externalId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    flowVersion: v.object({
      id: v.string(),
      displayName: v.string(),
      flowId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    request: v.union([
      v.pipe(
        v.object({
          type: v.literal('MOVE_ACTION'),
          request: v.object({
            name: v.string(),
            newParentStep: v.string(),
            stepLocationRelativeToNewParent: v.optional(
              v.picklist([
                'AFTER',
                'INSIDE_LOOP',
                'INSIDE_BATCH',
                'INSIDE_BRANCH',
                'INSIDE_ON_SUCCESS_BRANCH',
                'INSIDE_ON_FAILURE_BRANCH',
              ]),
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
        v.object({ type: v.literal('USE_AS_DRAFT'), request: v.object({ versionId: v.string() }) }),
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
                  useDeno: v.optional(v.boolean()),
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
                settings: v.object({ customLogoUrl: v.optional(v.string()), items: v.string() }),
              }),
            ]),
            v.intersect([
              v.object({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                skip: v.optional(v.boolean()),
                type: v.literal('PROCESS_IN_BATCHES'),
              }),
              v.object({
                settings: v.object({
                  customLogoUrl: v.optional(v.string()),
                  items: v.string(),
                  batchSize: v.optional(v.number(), 10),
                  timeoutSeconds: v.optional(v.number()),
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
            v.intersect([
              v.object({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                skip: v.optional(v.boolean()),
                type: v.literal('AI_ROUTER'),
              }),
              v.object({
                settings: v.object({
                  customLogoUrl: v.optional(v.string()),
                  text: v.string(),
                  question: v.string(),
                  branches: v.array(
                    v.union([
                      v.object({
                        branchType: v.literal('CONDITION'),
                        branchName: v.string(),
                        description: v.optional(v.string()),
                      }),
                      v.object({
                        branchType: v.literal('FALLBACK'),
                        branchName: v.string(),
                        description: v.optional(v.string()),
                      }),
                    ]),
                  ),
                  matchMode: v.optional(v.picklist(['BEST_MATCH', 'ALL_MATCHES'])),
                  minConfidence: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                  model: v.optional(v.string()),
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
              v.picklist([
                'AFTER',
                'INSIDE_LOOP',
                'INSIDE_BATCH',
                'INSIDE_BRANCH',
                'INSIDE_ON_SUCCESS_BRANCH',
                'INSIDE_ON_FAILURE_BRANCH',
              ]),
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
                    useDeno: v.optional(v.boolean()),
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
                  settings: v.object({ customLogoUrl: v.optional(v.string()), items: v.string() }),
                }),
              ]),
              v.intersect([
                v.object({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('PROCESS_IN_BATCHES'),
                }),
                v.object({
                  settings: v.object({
                    customLogoUrl: v.optional(v.string()),
                    items: v.string(),
                    batchSize: v.optional(v.number(), 10),
                    timeoutSeconds: v.optional(v.number()),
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
              v.intersect([
                v.object({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('AI_ROUTER'),
                }),
                v.object({
                  settings: v.object({
                    customLogoUrl: v.optional(v.string()),
                    text: v.string(),
                    question: v.string(),
                    branches: v.array(
                      v.union([
                        v.object({
                          branchType: v.literal('CONDITION'),
                          branchName: v.string(),
                          description: v.optional(v.string()),
                        }),
                        v.object({
                          branchType: v.literal('FALLBACK'),
                          branchName: v.string(),
                          description: v.optional(v.string()),
                        }),
                      ]),
                    ),
                    matchMode: v.optional(v.picklist(['BEST_MATCH', 'ALL_MATCHES'])),
                    minConfidence: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                    model: v.optional(v.string()),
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
            description: v.optional(v.string()),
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
        v.object({ type: v.literal('UPDATE_OWNER'), request: v.object({ ownerId: v.string() }) }),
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
    reason: v.optional(v.string()),
    project: v.optional(
      v.object({
        displayName: v.string(),
        externalId: v.optional(v.union([v.string(), v.null()])),
      }),
    ),
  }),
})

export type FlowUpdatedInputSchema = v.InferOutput<typeof FlowUpdatedInputSchema>

export const FlowDeletedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.deleted'),
  data: v.object({
    flow: v.object({
      id: v.string(),
      externalId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    flowVersion: v.object({
      id: v.string(),
      displayName: v.string(),
      flowId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(
      v.object({
        displayName: v.string(),
        externalId: v.optional(v.union([v.string(), v.null()])),
      }),
    ),
  }),
})

export type FlowDeletedInputSchema = v.InferOutput<typeof FlowDeletedInputSchema>

export const FlowPublishedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.published'),
  data: v.object({
    flow: v.object({
      id: v.string(),
      externalId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    flowVersion: v.object({
      id: v.string(),
      displayName: v.string(),
      flowId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(
      v.object({
        displayName: v.string(),
        externalId: v.optional(v.union([v.string(), v.null()])),
      }),
    ),
  }),
})

export type FlowPublishedInputSchema = v.InferOutput<typeof FlowPublishedInputSchema>

export const FlowActivatedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.activated'),
  data: v.object({
    flow: v.object({
      id: v.string(),
      externalId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    flowVersion: v.object({
      id: v.string(),
      displayName: v.string(),
      flowId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(
      v.object({
        displayName: v.string(),
        externalId: v.optional(v.union([v.string(), v.null()])),
      }),
    ),
  }),
})

export type FlowActivatedInputSchema = v.InferOutput<typeof FlowActivatedInputSchema>

export const FlowDeactivatedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.deactivated'),
  data: v.object({
    flow: v.object({
      id: v.string(),
      externalId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    flowVersion: v.object({
      id: v.string(),
      displayName: v.string(),
      flowId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(
      v.object({
        displayName: v.string(),
        externalId: v.optional(v.union([v.string(), v.null()])),
      }),
    ),
  }),
})

export type FlowDeactivatedInputSchema = v.InferOutput<typeof FlowDeactivatedInputSchema>

export const ConnectionUpsertedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('connection.upserted'),
  data: v.object({
    connection: v.object({
      displayName: v.string(),
      externalId: v.string(),
      pieceName: v.string(),
      status: v.string(),
      type: v.string(),
      id: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(v.object({ displayName: v.string() })),
  }),
})

export type ConnectionUpsertedInputSchema = v.InferOutput<typeof ConnectionUpsertedInputSchema>

export const ConnectionDeletedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('connection.deleted'),
  data: v.object({
    connection: v.object({
      displayName: v.string(),
      externalId: v.string(),
      pieceName: v.string(),
      status: v.string(),
      type: v.string(),
      id: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(v.object({ displayName: v.string() })),
  }),
})

export type ConnectionDeletedInputSchema = v.InferOutput<typeof ConnectionDeletedInputSchema>

export const FolderCreatedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('folder.created'),
  data: v.object({
    folder: v.object({
      id: v.string(),
      displayName: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(v.object({ displayName: v.string() })),
  }),
})

export type FolderCreatedInputSchema = v.InferOutput<typeof FolderCreatedInputSchema>

export const FolderUpdatedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('folder.updated'),
  data: v.object({
    folder: v.object({
      id: v.string(),
      displayName: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(v.object({ displayName: v.string() })),
  }),
})

export type FolderUpdatedInputSchema = v.InferOutput<typeof FolderUpdatedInputSchema>

export const FolderDeletedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('folder.deleted'),
  data: v.object({
    folder: v.object({
      id: v.string(),
      displayName: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(v.object({ displayName: v.string() })),
  }),
})

export type FolderDeletedInputSchema = v.InferOutput<typeof FolderDeletedInputSchema>

export const FlowRunStartedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.run.started'),
  data: v.object({
    flowRun: v.object({
      id: v.string(),
      startTime: v.optional(v.union([v.string(), v.null()])),
      finishTime: v.optional(v.union([v.string(), v.null()])),
      duration: v.optional(v.number()),
      triggeredBy: v.optional(v.string()),
      environment: v.string(),
      flowId: v.string(),
      flowVersionId: v.string(),
      stepNameToTest: v.optional(v.union([v.string(), v.null()])),
      flowDisplayName: v.optional(v.string()),
      status: v.string(),
    }),
    project: v.optional(v.object({ displayName: v.string() })),
  }),
})

export type FlowRunStartedInputSchema = v.InferOutput<typeof FlowRunStartedInputSchema>

export const FlowRunFinishedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.run.finished'),
  data: v.object({
    flowRun: v.object({
      id: v.string(),
      startTime: v.optional(v.union([v.string(), v.null()])),
      finishTime: v.optional(v.union([v.string(), v.null()])),
      duration: v.optional(v.number()),
      triggeredBy: v.optional(v.string()),
      environment: v.string(),
      flowId: v.string(),
      flowVersionId: v.string(),
      stepNameToTest: v.optional(v.union([v.string(), v.null()])),
      flowDisplayName: v.optional(v.string()),
      status: v.string(),
    }),
    project: v.optional(v.object({ displayName: v.string() })),
  }),
})

export type FlowRunFinishedInputSchema = v.InferOutput<typeof FlowRunFinishedInputSchema>

export const FlowRunRetriedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.run.retried'),
  data: v.object({
    flowRun: v.object({
      id: v.string(),
      startTime: v.optional(v.union([v.string(), v.null()])),
      finishTime: v.optional(v.union([v.string(), v.null()])),
      duration: v.optional(v.number()),
      triggeredBy: v.optional(v.string()),
      environment: v.string(),
      flowId: v.string(),
      flowVersionId: v.string(),
      stepNameToTest: v.optional(v.union([v.string(), v.null()])),
      flowDisplayName: v.optional(v.string()),
      status: v.string(),
    }),
    project: v.optional(v.object({ displayName: v.string() })),
  }),
})

export type FlowRunRetriedInputSchema = v.InferOutput<typeof FlowRunRetriedInputSchema>

export const AgentActionExecutedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('agent.action.executed'),
  data: v.object({
    source: v.picklist(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
    conversation: v.optional(
      v.object({
        id: v.string(),
        source: v.picklist(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
      }),
    ),
    agent: v.optional(v.object({ id: v.string(), displayName: v.optional(v.string()) })),
    flow: v.optional(v.object({ id: v.string(), runId: v.string() })),
    action: v.union([
      v.object({
        kind: v.literal('PIECE'),
        pieceName: v.string(),
        pieceDisplayName: v.string(),
        actionName: v.string(),
        displayName: v.string(),
      }),
      v.object({ kind: v.literal('FLOW'), flowId: v.string(), displayName: v.string() }),
    ]),
    outcome: v.optional(v.picklist(['SUCCEEDED', 'FAILED'])),
    connection: v.optional(v.object({ externalId: v.string(), label: v.optional(v.string()) })),
  }),
})

export type AgentActionExecutedInputSchema = v.InferOutput<typeof AgentActionExecutedInputSchema>

export const UserSignedUpInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('user.signed.up'),
  data: v.partial(
    v.object({
      source: v.union([v.literal('credentials'), v.literal('sso'), v.literal('managed')]),
      method: v.picklist(['EMAIL', 'GOOGLE', 'SAML', 'JWT']),
      user: v.object({
        email: v.string(),
        id: v.string(),
        firstName: v.string(),
        lastName: v.string(),
      }),
    }),
  ),
})

export type UserSignedUpInputSchema = v.InferOutput<typeof UserSignedUpInputSchema>

export const UserSignedInInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('user.signed.in'),
  data: v.partial(
    v.object({
      user: v.object({
        email: v.string(),
        id: v.string(),
        firstName: v.string(),
        lastName: v.string(),
      }),
      method: v.picklist(['EMAIL', 'GOOGLE', 'SAML', 'JWT']),
    }),
  ),
})

export type UserSignedInInputSchema = v.InferOutput<typeof UserSignedInInputSchema>

export const UserPasswordResetInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('user.password.reset'),
  data: v.partial(
    v.object({
      user: v.object({
        email: v.string(),
        id: v.string(),
        firstName: v.string(),
        lastName: v.string(),
      }),
    }),
  ),
})

export type UserPasswordResetInputSchema = v.InferOutput<typeof UserPasswordResetInputSchema>

export const UserInvitationSentInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('user.invitation.sent'),
  data: v.object({
    invitation: v.object({
      id: v.string(),
      email: v.string(),
      type: v.picklist(['PLATFORM', 'PROJECT']),
      platformRole: v.optional(v.union([v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']), v.null()])),
      projectId: v.optional(v.union([v.string(), v.null()])),
    }),
    projectRole: v.optional(v.union([v.object({ id: v.string(), name: v.string() }), v.null()])),
  }),
})

export type UserInvitationSentInputSchema = v.InferOutput<typeof UserInvitationSentInputSchema>

export const UserInvitationAcceptedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('user.invitation.accepted'),
  data: v.object({
    invitation: v.object({
      id: v.string(),
      email: v.string(),
      type: v.picklist(['PLATFORM', 'PROJECT']),
      platformRole: v.optional(v.union([v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']), v.null()])),
      projectId: v.optional(v.union([v.string(), v.null()])),
    }),
    projectRole: v.optional(v.union([v.object({ id: v.string(), name: v.string() }), v.null()])),
  }),
})

export type UserInvitationAcceptedInputSchema = v.InferOutput<
  typeof UserInvitationAcceptedInputSchema
>

export const UserInvitationDeletedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('user.invitation.deleted'),
  data: v.object({
    invitation: v.object({
      id: v.string(),
      email: v.string(),
      type: v.picklist(['PLATFORM', 'PROJECT']),
      platformRole: v.optional(v.union([v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']), v.null()])),
      projectId: v.optional(v.union([v.string(), v.null()])),
    }),
    projectRole: v.optional(v.union([v.object({ id: v.string(), name: v.string() }), v.null()])),
  }),
})

export type UserInvitationDeletedInputSchema = v.InferOutput<
  typeof UserInvitationDeletedInputSchema
>

export const UserEmailVerifiedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('user.email.verified'),
  data: v.partial(
    v.object({
      user: v.object({
        email: v.string(),
        id: v.string(),
        firstName: v.string(),
        lastName: v.string(),
      }),
    }),
  ),
})

export type UserEmailVerifiedInputSchema = v.InferOutput<typeof UserEmailVerifiedInputSchema>

export const SigningKeyCreatedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.union([v.literal('signing.key.created')]),
  data: v.object({
    signingKey: v.object({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      displayName: v.string(),
    }),
  }),
})

export type SigningKeyCreatedInputSchema = v.InferOutput<typeof SigningKeyCreatedInputSchema>

export const ProjectRoleCreatedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.union([
    v.literal('project.role.created'),
    v.literal('project.role.updated'),
    v.literal('project.role.deleted'),
  ]),
  data: v.object({
    projectRole: v.object({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      name: v.string(),
      permissions: v.array(v.string()),
      platformId: v.optional(v.union([v.string(), v.null()])),
    }),
  }),
})

export type ProjectRoleCreatedInputSchema = v.InferOutput<typeof ProjectRoleCreatedInputSchema>

export const ProjectReleaseCreatedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('project.release.created'),
  data: v.object({
    release: v.object({
      name: v.string(),
      description: v.optional(v.union([v.string(), v.null()])),
      type: v.string(),
      projectId: v.string(),
      importedByUser: v.optional(
        v.object({
          id: v.string(),
          email: v.string(),
          firstName: v.string(),
          status: v.string(),
          externalId: v.optional(v.union([v.string(), v.null()])),
          platformId: v.optional(v.union([v.string(), v.null()])),
          platformRole: v.string(),
          lastName: v.string(),
          created: v.string(),
          updated: v.string(),
          lastActiveDate: v.optional(v.union([v.string(), v.null()])),
          imageUrl: v.optional(v.union([v.string(), v.null()])),
        }),
      ),
    }),
  }),
})

export type ProjectReleaseCreatedInputSchema = v.InferOutput<
  typeof ProjectReleaseCreatedInputSchema
>

export const TemplateInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  name: v.string(),
  type: v.picklist(['OFFICIAL', 'SHARED', 'CUSTOM']),
  summary: v.string(),
  description: v.string(),
  tags: v.array(
    v.object({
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
  platformId: v.optional(v.union([v.string(), v.null()])),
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
                v.object({ type: v.picklist(['MANUAL', 'DYNAMIC']), schema: v.optional(v.any()) }),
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
  tables: v.optional(
    v.array(
      v.object({
        name: v.string(),
        externalId: v.string(),
        fields: v.array(
          v.object({
            name: v.string(),
            type: v.string(),
            data: v.optional(
              v.union([v.object({ options: v.array(v.object({ value: v.string() })) }), v.null()]),
            ),
            externalId: v.string(),
          }),
        ),
        status: v.optional(v.union([v.string(), v.null()])),
        trigger: v.optional(v.union([v.string(), v.null()])),
        data: v.optional(
          v.union([
            v.object({
              type: v.literal('CSV'),
              rows: v.array(v.array(v.object({ fieldId: v.string(), value: v.string() }))),
            }),
            v.null(),
          ]),
        ),
      }),
    ),
  ),
  status: v.picklist(['PUBLISHED', 'ARCHIVED']),
})

export type TemplateInputSchema = v.InferOutput<typeof TemplateInputSchema>

export const FolderInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  projectId: v.string(),
  displayName: v.string(),
  displayOrder: v.number(),
})

export type FolderInputSchema = v.InferOutput<typeof FolderInputSchema>

export const UserInputSchema = v.object({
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
})

export type UserInputSchema = v.InferOutput<typeof UserInputSchema>

export const UserInvitationInputSchema = v.object({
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
      v.object({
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
})

export type UserInvitationInputSchema = v.InferOutput<typeof UserInvitationInputSchema>

export const ProjectMemberInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
  userId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
  projectId: v.string(),
  projectRoleId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
})

export type ProjectMemberInputSchema = v.InferOutput<typeof ProjectMemberInputSchema>

export const ProjectInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  ownerId: v.string(),
  displayName: v.string(),
  platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
  maxConcurrentJobs: v.optional(v.union([v.number(), v.null()])),
  type: v.picklist(['TEAM', 'PERSONAL']),
  icon: v.object({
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
  externalId: v.optional(v.union([v.string(), v.null()])),
  releasesEnabled: v.boolean(),
  metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
  poolId: v.optional(v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()])),
  plan: v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    projectId: v.string(),
    locked: v.optional(v.boolean(), false),
    name: v.string(),
    piecesFilterType: v.picklist(['NONE', 'ALLOWED']),
    pieces: v.array(v.string()),
  }),
  analytics: v.object({
    totalUsers: v.number(),
    activeUsers: v.number(),
    totalFlows: v.number(),
    activeFlows: v.number(),
  }),
})

export type ProjectInputSchema = v.InferOutput<typeof ProjectInputSchema>

export const FlowInputSchema = v.object({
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
})

export type FlowInputSchema = v.InferOutput<typeof FlowInputSchema>

export const FlowRunInputSchema = v.object({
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
  flowVersion: v.optional(v.partial(v.object({ displayName: v.string() }))),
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
  steps: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
  failedStep: v.optional(v.object({ name: v.string(), displayName: v.string() })),
  stepNameToTest: v.optional(v.string()),
  archivedAt: v.optional(v.union([v.string(), v.null()])),
  stepsCount: v.optional(v.number()),
})

export type FlowRunInputSchema = v.InferOutput<typeof FlowRunInputSchema>

export const AppConnectionInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  externalId: v.string(),
  displayName: v.string(),
  type: v.picklist([
    'OAUTH2',
    'PLATFORM_OAUTH2',
    'CLOUD_OAUTH2',
    'SECRET_TEXT',
    'BASIC_AUTH',
    'CUSTOM_AUTH',
    'NO_AUTH',
  ]),
  pieceName: v.string(),
  projectIds: v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))),
  platformId: v.optional(v.union([v.string(), v.null()])),
  scope: v.picklist(['PROJECT', 'PLATFORM']),
  status: v.picklist(['ACTIVE', 'MISSING', 'ERROR']),
  ownerId: v.optional(v.union([v.string(), v.null()])),
  owner: v.optional(v.union([UserInputSchema, v.null()])),
  metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
  flowIds: v.optional(
    v.union([v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))), v.null()]),
  ),
  pieceVersion: v.string(),
  preSelectForNewProjects: v.boolean(),
  usingSecretManager: v.boolean(),
})

export type AppConnectionInputSchema = v.InferOutput<typeof AppConnectionInputSchema>

export const PieceInputSchema = v.object({
  id: v.optional(v.string()),
  name: v.string(),
  displayName: v.string(),
  logoUrl: v.string(),
  description: v.string(),
  authors: v.array(v.string()),
  platformId: v.optional(v.string()),
  directoryPath: v.optional(v.string()),
  auth: v.optional(
    v.union([
      v.union([
        v.object({
          displayName: v.string(),
          description: v.optional(v.string()),
          username: v.object({ displayName: v.string(), description: v.optional(v.string()) }),
          password: v.object({ displayName: v.string(), description: v.optional(v.string()) }),
          type: v.literal('BASIC_AUTH'),
          required: v.boolean(),
          defaultValue: v.optional(v.any()),
        }),
        v.object({
          displayName: v.string(),
          description: v.optional(v.string()),
          props: v.record(
            v.string(),
            v.union([
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('SHORT_TEXT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('LONG_TEXT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('NUMBER'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('CHECKBOX'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                options: v.object({
                  disabled: v.optional(v.boolean()),
                  placeholder: v.optional(v.string()),
                  options: v.array(v.object({ label: v.string(), value: v.any() })),
                }),
                type: v.literal('STATIC_DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
            ]),
          ),
          type: v.literal('CUSTOM_AUTH'),
          required: v.boolean(),
          defaultValue: v.optional(v.any()),
        }),
        v.object({
          displayName: v.string(),
          description: v.optional(v.string()),
          props: v.optional(
            v.record(
              v.string(),
              v.union([
                v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('SHORT_TEXT'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('SECRET_TEXT'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  options: v.object({
                    disabled: v.optional(v.boolean()),
                    placeholder: v.optional(v.string()),
                    options: v.array(v.object({ label: v.string(), value: v.any() })),
                  }),
                  type: v.literal('STATIC_DROPDOWN'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
              ]),
            ),
          ),
          authUrl: v.string(),
          tokenUrl: v.string(),
          scope: v.array(v.string()),
          prompt: v.optional(
            v.union([
              v.literal('none'),
              v.literal('consent'),
              v.literal('login'),
              v.literal('omit'),
            ]),
          ),
          pkce: v.optional(v.boolean()),
          pkceMethod: v.optional(v.union([v.literal('plain'), v.literal('S256')])),
          authorizationMethod: v.optional(v.picklist(['HEADER', 'BODY'])),
          grantType: v.optional(
            v.union([
              v.picklist(['authorization_code', 'client_credentials']),
              v.literal('both_client_credentials_and_authorization_code'),
            ]),
          ),
          extra: v.optional(v.record(v.string(), v.string())),
          type: v.literal('OAUTH2'),
          required: v.boolean(),
          defaultValue: v.optional(v.any()),
        }),
        v.object({
          displayName: v.string(),
          description: v.optional(v.string()),
          type: v.literal('SECRET_TEXT'),
          required: v.boolean(),
          defaultValue: v.optional(v.any()),
        }),
      ]),
      v.array(
        v.union([
          v.object({
            displayName: v.string(),
            description: v.optional(v.string()),
            username: v.object({ displayName: v.string(), description: v.optional(v.string()) }),
            password: v.object({ displayName: v.string(), description: v.optional(v.string()) }),
            type: v.literal('BASIC_AUTH'),
            required: v.boolean(),
            defaultValue: v.optional(v.any()),
          }),
          v.object({
            displayName: v.string(),
            description: v.optional(v.string()),
            props: v.record(
              v.string(),
              v.union([
                v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('SHORT_TEXT'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('LONG_TEXT'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('NUMBER'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('CHECKBOX'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  options: v.object({
                    disabled: v.optional(v.boolean()),
                    placeholder: v.optional(v.string()),
                    options: v.array(v.object({ label: v.string(), value: v.any() })),
                  }),
                  type: v.literal('STATIC_DROPDOWN'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
              ]),
            ),
            type: v.literal('CUSTOM_AUTH'),
            required: v.boolean(),
            defaultValue: v.optional(v.any()),
          }),
          v.object({
            displayName: v.string(),
            description: v.optional(v.string()),
            props: v.optional(
              v.record(
                v.string(),
                v.union([
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SHORT_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SECRET_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.object({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.object({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                ]),
              ),
            ),
            authUrl: v.string(),
            tokenUrl: v.string(),
            scope: v.array(v.string()),
            prompt: v.optional(
              v.union([
                v.literal('none'),
                v.literal('consent'),
                v.literal('login'),
                v.literal('omit'),
              ]),
            ),
            pkce: v.optional(v.boolean()),
            pkceMethod: v.optional(v.union([v.literal('plain'), v.literal('S256')])),
            authorizationMethod: v.optional(v.picklist(['HEADER', 'BODY'])),
            grantType: v.optional(
              v.union([
                v.picklist(['authorization_code', 'client_credentials']),
                v.literal('both_client_credentials_and_authorization_code'),
              ]),
            ),
            extra: v.optional(v.record(v.string(), v.string())),
            type: v.literal('OAUTH2'),
            required: v.boolean(),
            defaultValue: v.optional(v.any()),
          }),
          v.object({
            displayName: v.string(),
            description: v.optional(v.string()),
            type: v.literal('SECRET_TEXT'),
            required: v.boolean(),
            defaultValue: v.optional(v.any()),
          }),
        ]),
      ),
    ]),
  ),
  version: v.string(),
  categories: v.optional(
    v.array(
      v.picklist([
        'ARTIFICIAL_INTELLIGENCE',
        'COMMUNICATION',
        'COMMERCE',
        'CORE',
        'UNIVERSAL_AI',
        'FLOW_CONTROL',
        'BUSINESS_INTELLIGENCE',
        'ACCOUNTING',
        'PRODUCTIVITY',
        'CONTENT_AND_FILES',
        'DEVELOPER_TOOLS',
        'CUSTOMER_SUPPORT',
        'FORMS_AND_SURVEYS',
        'HUMAN_RESOURCES',
        'PAYMENT_PROCESSING',
        'MARKETING',
        'SALES_AND_CRM',
      ]),
    ),
  ),
  minimumSupportedRelease: v.optional(v.string()),
  maximumSupportedRelease: v.optional(v.string()),
  i18n: v.optional(v.record(v.string(), v.record(v.string(), v.string()))),
  actions: v.record(
    v.string(),
    v.object({
      name: v.string(),
      displayName: v.string(),
      description: v.string(),
      props: v.record(
        v.string(),
        v.union([
          v.union([
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('SHORT_TEXT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('LONG_TEXT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('MARKDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('CHECKBOX'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              options: v.object({
                disabled: v.optional(v.boolean()),
                placeholder: v.optional(v.string()),
                options: v.array(v.object({ label: v.string(), value: v.any() })),
              }),
              type: v.literal('STATIC_DROPDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              options: v.object({
                disabled: v.optional(v.boolean()),
                placeholder: v.optional(v.string()),
                options: v.array(v.object({ label: v.string(), value: v.any() })),
              }),
              type: v.literal('STATIC_MULTI_SELECT_DROPDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('DROPDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
              refreshers: v.array(v.string()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('MULTI_SELECT_DROPDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
              refreshers: v.array(v.string()),
            }),
            v.object({
              refreshers: v.array(v.string()),
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('DYNAMIC'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('NUMBER'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              properties: v.record(
                v.string(),
                v.union([
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SHORT_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('LONG_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.object({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.object({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('MULTI_SELECT_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                    refreshers: v.array(v.string()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.object({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.object({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('CHECKBOX'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('NUMBER'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('FILE'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('DATE_TIME'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                ]),
              ),
              type: v.literal('ARRAY'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('OBJECT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('JSON'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('DATE_TIME'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('FILE'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('COLOR'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
          ]),
          v.union([
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              username: v.object({ displayName: v.string(), description: v.optional(v.string()) }),
              password: v.object({ displayName: v.string(), description: v.optional(v.string()) }),
              type: v.literal('BASIC_AUTH'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              props: v.record(
                v.string(),
                v.union([
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SHORT_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('LONG_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('NUMBER'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('CHECKBOX'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.object({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.object({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                ]),
              ),
              type: v.literal('CUSTOM_AUTH'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              props: v.optional(
                v.record(
                  v.string(),
                  v.union([
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SHORT_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SECRET_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.object({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.object({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                  ]),
                ),
              ),
              authUrl: v.string(),
              tokenUrl: v.string(),
              scope: v.array(v.string()),
              prompt: v.optional(
                v.union([
                  v.literal('none'),
                  v.literal('consent'),
                  v.literal('login'),
                  v.literal('omit'),
                ]),
              ),
              pkce: v.optional(v.boolean()),
              pkceMethod: v.optional(v.union([v.literal('plain'), v.literal('S256')])),
              authorizationMethod: v.optional(v.picklist(['HEADER', 'BODY'])),
              grantType: v.optional(
                v.union([
                  v.picklist(['authorization_code', 'client_credentials']),
                  v.literal('both_client_credentials_and_authorization_code'),
                ]),
              ),
              extra: v.optional(v.record(v.string(), v.string())),
              type: v.literal('OAUTH2'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('SECRET_TEXT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
          ]),
        ]),
      ),
      requireAuth: v.boolean(),
      errorHandlingOptions: v.optional(
        v.object({
          retryOnFailure: v.partial(v.object({ defaultValue: v.boolean(), hide: v.boolean() })),
          continueOnFailure: v.partial(v.object({ defaultValue: v.boolean(), hide: v.boolean() })),
        }),
      ),
    }),
  ),
  triggers: v.record(
    v.string(),
    v.object({
      name: v.string(),
      displayName: v.string(),
      description: v.string(),
      props: v.record(
        v.string(),
        v.union([
          v.union([
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('SHORT_TEXT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('LONG_TEXT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('MARKDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('CHECKBOX'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              options: v.object({
                disabled: v.optional(v.boolean()),
                placeholder: v.optional(v.string()),
                options: v.array(v.object({ label: v.string(), value: v.any() })),
              }),
              type: v.literal('STATIC_DROPDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              options: v.object({
                disabled: v.optional(v.boolean()),
                placeholder: v.optional(v.string()),
                options: v.array(v.object({ label: v.string(), value: v.any() })),
              }),
              type: v.literal('STATIC_MULTI_SELECT_DROPDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('DROPDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
              refreshers: v.array(v.string()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('MULTI_SELECT_DROPDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
              refreshers: v.array(v.string()),
            }),
            v.object({
              refreshers: v.array(v.string()),
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('DYNAMIC'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('NUMBER'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              properties: v.record(
                v.string(),
                v.union([
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SHORT_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('LONG_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.object({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.object({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('MULTI_SELECT_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                    refreshers: v.array(v.string()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.object({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.object({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('CHECKBOX'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('NUMBER'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('FILE'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('DATE_TIME'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                ]),
              ),
              type: v.literal('ARRAY'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('OBJECT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('JSON'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('DATE_TIME'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('FILE'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('COLOR'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
          ]),
          v.union([
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              username: v.object({ displayName: v.string(), description: v.optional(v.string()) }),
              password: v.object({ displayName: v.string(), description: v.optional(v.string()) }),
              type: v.literal('BASIC_AUTH'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              props: v.record(
                v.string(),
                v.union([
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SHORT_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('LONG_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('NUMBER'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('CHECKBOX'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.object({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.object({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                ]),
              ),
              type: v.literal('CUSTOM_AUTH'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              props: v.optional(
                v.record(
                  v.string(),
                  v.union([
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SHORT_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SECRET_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.object({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.object({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                  ]),
                ),
              ),
              authUrl: v.string(),
              tokenUrl: v.string(),
              scope: v.array(v.string()),
              prompt: v.optional(
                v.union([
                  v.literal('none'),
                  v.literal('consent'),
                  v.literal('login'),
                  v.literal('omit'),
                ]),
              ),
              pkce: v.optional(v.boolean()),
              pkceMethod: v.optional(v.union([v.literal('plain'), v.literal('S256')])),
              authorizationMethod: v.optional(v.picklist(['HEADER', 'BODY'])),
              grantType: v.optional(
                v.union([
                  v.picklist(['authorization_code', 'client_credentials']),
                  v.literal('both_client_credentials_and_authorization_code'),
                ]),
              ),
              extra: v.optional(v.record(v.string(), v.string())),
              type: v.literal('OAUTH2'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('SECRET_TEXT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
          ]),
        ]),
      ),
      errorHandlingOptions: v.optional(
        v.object({
          retryOnFailure: v.partial(v.object({ defaultValue: v.boolean(), hide: v.boolean() })),
          continueOnFailure: v.partial(v.object({ defaultValue: v.boolean(), hide: v.boolean() })),
        }),
      ),
      type: v.picklist(['POLLING', 'WEBHOOK', 'APP_WEBHOOK', 'MANUAL']),
      sampleData: v.any(),
      handshakeConfiguration: v.optional(v.any()),
      renewConfiguration: v.optional(
        v.union([
          v.object({ strategy: v.literal('CRON'), cronExpression: v.string() }),
          v.object({ strategy: v.literal('NONE') }),
        ]),
      ),
      testStrategy: v.picklist(['SIMULATION', 'TEST_FUNCTION']),
    }),
  ),
})

export type PieceInputSchema = v.InferOutput<typeof PieceInputSchema>

export const GitRepoInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  remoteUrl: v.string(),
  branch: v.string(),
  branchType: v.picklist(['PRODUCTION', 'DEVELOPMENT']),
  projectId: v.string(),
  slug: v.string(),
})

export type GitRepoInputSchema = v.InferOutput<typeof GitRepoInputSchema>

export const ProjectReleaseInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  projectId: v.string(),
  name: v.string(),
  description: v.optional(v.union([v.string(), v.null()])),
  importedBy: v.optional(v.union([v.string(), v.null()])),
  fileId: v.string(),
  type: v.picklist(['GIT', 'PROJECT', 'ROLLBACK']),
  importedByUser: v.optional(UserInputSchema),
})

export type ProjectReleaseInputSchema = v.InferOutput<typeof ProjectReleaseInputSchema>

export const EmbeddingInputSchema = v.object({
  allowedEmbedOrigins: v.pipe(
    v.array(v.pipe(v.string(), v.url(), v.maxCodePoints(300))),
    v.minLength(1),
    v.maxLength(50),
  ),
})

export type EmbeddingInputSchema = v.InferOutput<typeof EmbeddingInputSchema>

export const FlowCreatedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.created'),
  data: v.strictObject({
    flow: v.strictObject({
      id: v.string(),
      externalId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(
      v.strictObject({
        displayName: v.string(),
        externalId: v.optional(v.union([v.string(), v.null()])),
      }),
    ),
  }),
})

export type FlowCreatedSchema = v.InferOutput<typeof FlowCreatedSchema>

export const FlowUpdatedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.updated'),
  data: v.strictObject({
    flow: v.strictObject({
      id: v.string(),
      externalId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    flowVersion: v.strictObject({
      id: v.string(),
      displayName: v.string(),
      flowId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    request: v.union([
      v.pipe(
        v.strictObject({
          type: v.literal('MOVE_ACTION'),
          request: v.strictObject({
            name: v.string(),
            newParentStep: v.string(),
            stepLocationRelativeToNewParent: v.optional(
              v.picklist([
                'AFTER',
                'INSIDE_LOOP',
                'INSIDE_BATCH',
                'INSIDE_BRANCH',
                'INSIDE_ON_SUCCESS_BRANCH',
                'INSIDE_ON_FAILURE_BRANCH',
              ]),
            ),
            branchIndex: v.optional(v.number()),
          }),
        }),
        v.description('Move Action'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('CHANGE_STATUS'),
          request: v.strictObject({ status: v.picklist(['ENABLED', 'DISABLED']) }),
        }),
        v.description('Change Status'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('LOCK_AND_PUBLISH'),
          request: v.partial(v.strictObject({ status: v.picklist(['ENABLED', 'DISABLED']) })),
        }),
        v.description('Lock and Publish'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('USE_AS_DRAFT'),
          request: v.strictObject({ versionId: v.string() }),
        }),
        v.description('Copy as Draft'),
      ),
      v.pipe(
        v.strictObject({ type: v.literal('LOCK_FLOW'), request: v.partial(v.strictObject({})) }),
        v.description('Lock Flow'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('IMPORT_FLOW'),
          request: v.strictObject({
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
            schemaVersion: v.optional(v.union([v.string(), v.null()])),
            notes: v.optional(
              v.union([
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
                v.null(),
              ]),
            ),
          }),
        }),
        v.description('Import Flow'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('CHANGE_NAME'),
          request: v.strictObject({ displayName: v.string() }),
        }),
        v.description('Change Name'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('DELETE_ACTION'),
          request: v.strictObject({ names: v.array(v.string()) }),
        }),
        v.description('Delete Action'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('UPDATE_ACTION'),
          request: v.union([
            v.intersect([
              v.strictObject({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                skip: v.optional(v.boolean()),
                type: v.literal('CODE'),
              }),
              v.strictObject({
                settings: v.strictObject({
                  customLogoUrl: v.optional(v.string()),
                  sourceCode: v.strictObject({ packageJson: v.string(), code: v.string() }),
                  input: v.record(v.string(), v.any()),
                  errorHandlingOptions: v.optional(
                    v.partial(
                      v.strictObject({
                        continueOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                        retryOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                      }),
                    ),
                  ),
                  useDeno: v.optional(v.boolean()),
                }),
              }),
            ]),
            v.intersect([
              v.strictObject({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                skip: v.optional(v.boolean()),
                type: v.literal('LOOP_ON_ITEMS'),
              }),
              v.strictObject({
                settings: v.strictObject({
                  customLogoUrl: v.optional(v.string()),
                  items: v.string(),
                }),
              }),
            ]),
            v.intersect([
              v.strictObject({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                skip: v.optional(v.boolean()),
                type: v.literal('PROCESS_IN_BATCHES'),
              }),
              v.strictObject({
                settings: v.strictObject({
                  customLogoUrl: v.optional(v.string()),
                  items: v.string(),
                  batchSize: v.optional(v.number(), 10),
                  timeoutSeconds: v.optional(v.number()),
                  errorHandlingOptions: v.optional(
                    v.partial(
                      v.strictObject({
                        continueOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                        retryOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                      }),
                    ),
                  ),
                }),
              }),
            ]),
            v.intersect([
              v.strictObject({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                skip: v.optional(v.boolean()),
                type: v.literal('PIECE'),
              }),
              v.strictObject({
                settings: v.strictObject({
                  customLogoUrl: v.optional(v.string()),
                  propertySettings: v.record(
                    v.string(),
                    v.strictObject({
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
                      v.strictObject({
                        continueOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                        retryOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                      }),
                    ),
                  ),
                }),
              }),
            ]),
            v.intersect([
              v.strictObject({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                skip: v.optional(v.boolean()),
                type: v.literal('ROUTER'),
              }),
              v.strictObject({
                settings: v.strictObject({
                  customLogoUrl: v.optional(v.string()),
                  branches: v.array(
                    v.union([
                      v.strictObject({
                        conditions: v.array(
                          v.array(
                            v.union([
                              v.strictObject({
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
                              v.strictObject({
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
                              v.strictObject({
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
                              v.strictObject({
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
                      v.strictObject({ branchType: v.literal('FALLBACK'), branchName: v.string() }),
                    ]),
                  ),
                  executionType: v.picklist(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                }),
              }),
            ]),
            v.intersect([
              v.strictObject({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                skip: v.optional(v.boolean()),
                type: v.literal('AI_ROUTER'),
              }),
              v.strictObject({
                settings: v.strictObject({
                  customLogoUrl: v.optional(v.string()),
                  text: v.string(),
                  question: v.string(),
                  branches: v.array(
                    v.union([
                      v.strictObject({
                        branchType: v.literal('CONDITION'),
                        branchName: v.string(),
                        description: v.optional(v.string()),
                      }),
                      v.strictObject({
                        branchType: v.literal('FALLBACK'),
                        branchName: v.string(),
                        description: v.optional(v.string()),
                      }),
                    ]),
                  ),
                  matchMode: v.optional(v.picklist(['BEST_MATCH', 'ALL_MATCHES'])),
                  minConfidence: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                  model: v.optional(v.string()),
                }),
              }),
            ]),
          ]),
        }),
        v.description('Update Action'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('ADD_ACTION'),
          request: v.strictObject({
            parentStep: v.string(),
            stepLocationRelativeToParent: v.optional(
              v.picklist([
                'AFTER',
                'INSIDE_LOOP',
                'INSIDE_BATCH',
                'INSIDE_BRANCH',
                'INSIDE_ON_SUCCESS_BRANCH',
                'INSIDE_ON_FAILURE_BRANCH',
              ]),
            ),
            branchIndex: v.optional(v.number()),
            action: v.union([
              v.intersect([
                v.strictObject({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('CODE'),
                }),
                v.strictObject({
                  settings: v.strictObject({
                    customLogoUrl: v.optional(v.string()),
                    sourceCode: v.strictObject({ packageJson: v.string(), code: v.string() }),
                    input: v.record(v.string(), v.any()),
                    errorHandlingOptions: v.optional(
                      v.partial(
                        v.strictObject({
                          continueOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                          retryOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                        }),
                      ),
                    ),
                    useDeno: v.optional(v.boolean()),
                  }),
                }),
              ]),
              v.intersect([
                v.strictObject({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('LOOP_ON_ITEMS'),
                }),
                v.strictObject({
                  settings: v.strictObject({
                    customLogoUrl: v.optional(v.string()),
                    items: v.string(),
                  }),
                }),
              ]),
              v.intersect([
                v.strictObject({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('PROCESS_IN_BATCHES'),
                }),
                v.strictObject({
                  settings: v.strictObject({
                    customLogoUrl: v.optional(v.string()),
                    items: v.string(),
                    batchSize: v.optional(v.number(), 10),
                    timeoutSeconds: v.optional(v.number()),
                    errorHandlingOptions: v.optional(
                      v.partial(
                        v.strictObject({
                          continueOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                          retryOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                        }),
                      ),
                    ),
                  }),
                }),
              ]),
              v.intersect([
                v.strictObject({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('PIECE'),
                }),
                v.strictObject({
                  settings: v.strictObject({
                    customLogoUrl: v.optional(v.string()),
                    propertySettings: v.record(
                      v.string(),
                      v.strictObject({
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
                        v.strictObject({
                          continueOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                          retryOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                        }),
                      ),
                    ),
                  }),
                }),
              ]),
              v.intersect([
                v.strictObject({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('ROUTER'),
                }),
                v.strictObject({
                  settings: v.strictObject({
                    customLogoUrl: v.optional(v.string()),
                    branches: v.array(
                      v.union([
                        v.strictObject({
                          conditions: v.array(
                            v.array(
                              v.union([
                                v.strictObject({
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
                                v.strictObject({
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
                                v.strictObject({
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
                                v.strictObject({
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
                        v.strictObject({
                          branchType: v.literal('FALLBACK'),
                          branchName: v.string(),
                        }),
                      ]),
                    ),
                    executionType: v.picklist(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                  }),
                }),
              ]),
              v.intersect([
                v.strictObject({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('AI_ROUTER'),
                }),
                v.strictObject({
                  settings: v.strictObject({
                    customLogoUrl: v.optional(v.string()),
                    text: v.string(),
                    question: v.string(),
                    branches: v.array(
                      v.union([
                        v.strictObject({
                          branchType: v.literal('CONDITION'),
                          branchName: v.string(),
                          description: v.optional(v.string()),
                        }),
                        v.strictObject({
                          branchType: v.literal('FALLBACK'),
                          branchName: v.string(),
                          description: v.optional(v.string()),
                        }),
                      ]),
                    ),
                    matchMode: v.optional(v.picklist(['BEST_MATCH', 'ALL_MATCHES'])),
                    minConfidence: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                    model: v.optional(v.string()),
                  }),
                }),
              ]),
            ]),
          }),
        }),
        v.description('Add Action'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('UPDATE_TRIGGER'),
          request: v.union([
            v.strictObject({
              name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
              valid: v.boolean(),
              displayName: v.string(),
              nextAction: v.optional(v.any()),
              type: v.literal('EMPTY'),
              settings: v.any(),
            }),
            v.intersect([
              v.strictObject({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                nextAction: v.optional(v.any()),
                type: v.literal('PIECE_TRIGGER'),
              }),
              v.strictObject({
                settings: v.strictObject({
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
            ]),
          ]),
        }),
        v.description('Update Trigger'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('CHANGE_FOLDER'),
          request: v.partial(v.strictObject({ folderId: v.union([v.string(), v.null()]) })),
        }),
        v.description('Change Folder'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('DUPLICATE_ACTION'),
          request: v.strictObject({ stepName: v.string() }),
        }),
        v.description('Duplicate Action'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('DELETE_BRANCH'),
          request: v.strictObject({ branchIndex: v.number(), stepName: v.string() }),
        }),
        v.description('Delete Branch'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('ADD_BRANCH'),
          request: v.strictObject({
            branchIndex: v.number(),
            stepName: v.string(),
            conditions: v.optional(
              v.array(
                v.array(
                  v.union([
                    v.strictObject({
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
                    v.strictObject({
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
                    v.strictObject({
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
                    v.strictObject({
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
            description: v.optional(v.string()),
            branchName: v.string(),
          }),
        }),
        v.description('Add Branch'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('DUPLICATE_BRANCH'),
          request: v.strictObject({ branchIndex: v.number(), stepName: v.string() }),
        }),
        v.description('Duplicate Branch'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('SET_SKIP_ACTION'),
          request: v.strictObject({ names: v.array(v.string()), skip: v.boolean() }),
        }),
        v.description('Skip Action'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('UPDATE_METADATA'),
          request: v.partial(
            v.strictObject({ metadata: v.union([v.record(v.string(), v.any()), v.null()]) }),
          ),
        }),
        v.description('Update Metadata'),
      ),
      v.strictObject({
        type: v.literal('MOVE_BRANCH'),
        request: v.strictObject({
          sourceBranchIndex: v.number(),
          targetBranchIndex: v.number(),
          stepName: v.string(),
        }),
      }),
      v.strictObject({
        type: v.literal('SAVE_SAMPLE_DATA'),
        request: v.strictObject({
          stepName: v.string(),
          payload: v.any(),
          type: v.picklist(['INPUT', 'OUTPUT']),
        }),
      }),
      v.pipe(
        v.strictObject({
          type: v.literal('UPDATE_MINUTES_SAVED'),
          request: v.partial(v.strictObject({ timeSavedPerRun: v.union([v.number(), v.null()]) })),
        }),
        v.description('Update Minutes Saved'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('UPDATE_OWNER'),
          request: v.strictObject({ ownerId: v.string() }),
        }),
        v.description('Update Owner'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('UPDATE_NOTE'),
          request: v.strictObject({
            id: v.string(),
            content: v.string(),
            ownerId: v.optional(v.union([v.string(), v.null()])),
            color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
            position: v.strictObject({ x: v.number(), y: v.number() }),
            size: v.strictObject({ width: v.number(), height: v.number() }),
          }),
        }),
        v.description('Update Note'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('DELETE_NOTE'),
          request: v.strictObject({ id: v.string() }),
        }),
        v.description('Delete Note'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('ADD_NOTE'),
          request: v.strictObject({
            id: v.string(),
            content: v.string(),
            color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
            position: v.strictObject({ x: v.number(), y: v.number() }),
            size: v.strictObject({ width: v.number(), height: v.number() }),
          }),
        }),
        v.description('Add Note'),
      ),
      v.pipe(
        v.strictObject({
          type: v.literal('UPDATE_SAMPLE_DATA_INFO'),
          request: v.strictObject({
            stepName: v.string(),
            sampleDataSettings: v.optional(
              v.union([
                v.partial(
                  v.strictObject({
                    sampleDataFileId: v.string(),
                    sampleDataInputFileId: v.string(),
                  }),
                ),
                v.null(),
              ]),
            ),
          }),
        }),
        v.description('Update Sample Data Info'),
      ),
    ]),
    reason: v.optional(v.string()),
    project: v.optional(
      v.strictObject({
        displayName: v.string(),
        externalId: v.optional(v.union([v.string(), v.null()])),
      }),
    ),
  }),
})

export type FlowUpdatedSchema = v.InferOutput<typeof FlowUpdatedSchema>

export const FlowDeletedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.deleted'),
  data: v.strictObject({
    flow: v.strictObject({
      id: v.string(),
      externalId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    flowVersion: v.strictObject({
      id: v.string(),
      displayName: v.string(),
      flowId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(
      v.strictObject({
        displayName: v.string(),
        externalId: v.optional(v.union([v.string(), v.null()])),
      }),
    ),
  }),
})

export type FlowDeletedSchema = v.InferOutput<typeof FlowDeletedSchema>

export const FlowPublishedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.published'),
  data: v.strictObject({
    flow: v.strictObject({
      id: v.string(),
      externalId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    flowVersion: v.strictObject({
      id: v.string(),
      displayName: v.string(),
      flowId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(
      v.strictObject({
        displayName: v.string(),
        externalId: v.optional(v.union([v.string(), v.null()])),
      }),
    ),
  }),
})

export type FlowPublishedSchema = v.InferOutput<typeof FlowPublishedSchema>

export const FlowActivatedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.activated'),
  data: v.strictObject({
    flow: v.strictObject({
      id: v.string(),
      externalId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    flowVersion: v.strictObject({
      id: v.string(),
      displayName: v.string(),
      flowId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(
      v.strictObject({
        displayName: v.string(),
        externalId: v.optional(v.union([v.string(), v.null()])),
      }),
    ),
  }),
})

export type FlowActivatedSchema = v.InferOutput<typeof FlowActivatedSchema>

export const FlowDeactivatedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.deactivated'),
  data: v.strictObject({
    flow: v.strictObject({
      id: v.string(),
      externalId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    flowVersion: v.strictObject({
      id: v.string(),
      displayName: v.string(),
      flowId: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(
      v.strictObject({
        displayName: v.string(),
        externalId: v.optional(v.union([v.string(), v.null()])),
      }),
    ),
  }),
})

export type FlowDeactivatedSchema = v.InferOutput<typeof FlowDeactivatedSchema>

export const ConnectionUpsertedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('connection.upserted'),
  data: v.strictObject({
    connection: v.strictObject({
      displayName: v.string(),
      externalId: v.string(),
      pieceName: v.string(),
      status: v.string(),
      type: v.string(),
      id: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(v.strictObject({ displayName: v.string() })),
  }),
})

export type ConnectionUpsertedSchema = v.InferOutput<typeof ConnectionUpsertedSchema>

export const ConnectionDeletedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('connection.deleted'),
  data: v.strictObject({
    connection: v.strictObject({
      displayName: v.string(),
      externalId: v.string(),
      pieceName: v.string(),
      status: v.string(),
      type: v.string(),
      id: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(v.strictObject({ displayName: v.string() })),
  }),
})

export type ConnectionDeletedSchema = v.InferOutput<typeof ConnectionDeletedSchema>

export const FolderCreatedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('folder.created'),
  data: v.strictObject({
    folder: v.strictObject({
      id: v.string(),
      displayName: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(v.strictObject({ displayName: v.string() })),
  }),
})

export type FolderCreatedSchema = v.InferOutput<typeof FolderCreatedSchema>

export const FolderUpdatedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('folder.updated'),
  data: v.strictObject({
    folder: v.strictObject({
      id: v.string(),
      displayName: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(v.strictObject({ displayName: v.string() })),
  }),
})

export type FolderUpdatedSchema = v.InferOutput<typeof FolderUpdatedSchema>

export const FolderDeletedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('folder.deleted'),
  data: v.strictObject({
    folder: v.strictObject({
      id: v.string(),
      displayName: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(v.strictObject({ displayName: v.string() })),
  }),
})

export type FolderDeletedSchema = v.InferOutput<typeof FolderDeletedSchema>

export const FlowRunStartedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.run.started'),
  data: v.strictObject({
    flowRun: v.strictObject({
      id: v.string(),
      startTime: v.optional(v.union([v.string(), v.null()])),
      finishTime: v.optional(v.union([v.string(), v.null()])),
      duration: v.optional(v.number()),
      triggeredBy: v.optional(v.string()),
      environment: v.string(),
      flowId: v.string(),
      flowVersionId: v.string(),
      stepNameToTest: v.optional(v.union([v.string(), v.null()])),
      flowDisplayName: v.optional(v.string()),
      status: v.string(),
    }),
    project: v.optional(v.strictObject({ displayName: v.string() })),
  }),
})

export type FlowRunStartedSchema = v.InferOutput<typeof FlowRunStartedSchema>

export const FlowRunFinishedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.run.finished'),
  data: v.strictObject({
    flowRun: v.strictObject({
      id: v.string(),
      startTime: v.optional(v.union([v.string(), v.null()])),
      finishTime: v.optional(v.union([v.string(), v.null()])),
      duration: v.optional(v.number()),
      triggeredBy: v.optional(v.string()),
      environment: v.string(),
      flowId: v.string(),
      flowVersionId: v.string(),
      stepNameToTest: v.optional(v.union([v.string(), v.null()])),
      flowDisplayName: v.optional(v.string()),
      status: v.string(),
    }),
    project: v.optional(v.strictObject({ displayName: v.string() })),
  }),
})

export type FlowRunFinishedSchema = v.InferOutput<typeof FlowRunFinishedSchema>

export const FlowRunRetriedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.run.retried'),
  data: v.strictObject({
    flowRun: v.strictObject({
      id: v.string(),
      startTime: v.optional(v.union([v.string(), v.null()])),
      finishTime: v.optional(v.union([v.string(), v.null()])),
      duration: v.optional(v.number()),
      triggeredBy: v.optional(v.string()),
      environment: v.string(),
      flowId: v.string(),
      flowVersionId: v.string(),
      stepNameToTest: v.optional(v.union([v.string(), v.null()])),
      flowDisplayName: v.optional(v.string()),
      status: v.string(),
    }),
    project: v.optional(v.strictObject({ displayName: v.string() })),
  }),
})

export type FlowRunRetriedSchema = v.InferOutput<typeof FlowRunRetriedSchema>

export const UserSignedUpSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('user.signed.up'),
  data: v.partial(
    v.strictObject({
      source: v.union([v.literal('credentials'), v.literal('sso'), v.literal('managed')]),
      method: v.picklist(['EMAIL', 'GOOGLE', 'SAML', 'JWT']),
      user: v.strictObject({
        email: v.string(),
        id: v.string(),
        firstName: v.string(),
        lastName: v.string(),
      }),
    }),
  ),
})

export type UserSignedUpSchema = v.InferOutput<typeof UserSignedUpSchema>

export const UserSignedInSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('user.signed.in'),
  data: v.partial(
    v.strictObject({
      user: v.strictObject({
        email: v.string(),
        id: v.string(),
        firstName: v.string(),
        lastName: v.string(),
      }),
      method: v.picklist(['EMAIL', 'GOOGLE', 'SAML', 'JWT']),
    }),
  ),
})

export type UserSignedInSchema = v.InferOutput<typeof UserSignedInSchema>

export const UserPasswordResetSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('user.password.reset'),
  data: v.partial(
    v.strictObject({
      user: v.strictObject({
        email: v.string(),
        id: v.string(),
        firstName: v.string(),
        lastName: v.string(),
      }),
    }),
  ),
})

export type UserPasswordResetSchema = v.InferOutput<typeof UserPasswordResetSchema>

export const UserInvitationSentSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('user.invitation.sent'),
  data: v.strictObject({
    invitation: v.strictObject({
      id: v.string(),
      email: v.string(),
      type: v.picklist(['PLATFORM', 'PROJECT']),
      platformRole: v.optional(v.union([v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']), v.null()])),
      projectId: v.optional(v.union([v.string(), v.null()])),
    }),
    projectRole: v.optional(
      v.union([v.strictObject({ id: v.string(), name: v.string() }), v.null()]),
    ),
  }),
})

export type UserInvitationSentSchema = v.InferOutput<typeof UserInvitationSentSchema>

export const UserInvitationAcceptedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('user.invitation.accepted'),
  data: v.strictObject({
    invitation: v.strictObject({
      id: v.string(),
      email: v.string(),
      type: v.picklist(['PLATFORM', 'PROJECT']),
      platformRole: v.optional(v.union([v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']), v.null()])),
      projectId: v.optional(v.union([v.string(), v.null()])),
    }),
    projectRole: v.optional(
      v.union([v.strictObject({ id: v.string(), name: v.string() }), v.null()]),
    ),
  }),
})

export type UserInvitationAcceptedSchema = v.InferOutput<typeof UserInvitationAcceptedSchema>

export const UserInvitationDeletedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('user.invitation.deleted'),
  data: v.strictObject({
    invitation: v.strictObject({
      id: v.string(),
      email: v.string(),
      type: v.picklist(['PLATFORM', 'PROJECT']),
      platformRole: v.optional(v.union([v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']), v.null()])),
      projectId: v.optional(v.union([v.string(), v.null()])),
    }),
    projectRole: v.optional(
      v.union([v.strictObject({ id: v.string(), name: v.string() }), v.null()]),
    ),
  }),
})

export type UserInvitationDeletedSchema = v.InferOutput<typeof UserInvitationDeletedSchema>

export const UserEmailVerifiedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('user.email.verified'),
  data: v.partial(
    v.strictObject({
      user: v.strictObject({
        email: v.string(),
        id: v.string(),
        firstName: v.string(),
        lastName: v.string(),
      }),
    }),
  ),
})

export type UserEmailVerifiedSchema = v.InferOutput<typeof UserEmailVerifiedSchema>

export const SigningKeyCreatedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.union([v.literal('signing.key.created')]),
  data: v.strictObject({
    signingKey: v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      displayName: v.string(),
    }),
  }),
})

export type SigningKeyCreatedSchema = v.InferOutput<typeof SigningKeyCreatedSchema>

export const ProjectRoleCreatedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.union([
    v.literal('project.role.created'),
    v.literal('project.role.updated'),
    v.literal('project.role.deleted'),
  ]),
  data: v.strictObject({
    projectRole: v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      name: v.string(),
      permissions: v.array(v.string()),
      platformId: v.optional(v.union([v.string(), v.null()])),
    }),
  }),
})

export type ProjectRoleCreatedSchema = v.InferOutput<typeof ProjectRoleCreatedSchema>

export const ProjectReleaseCreatedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('project.release.created'),
  data: v.strictObject({
    release: v.strictObject({
      name: v.string(),
      description: v.optional(v.union([v.string(), v.null()])),
      type: v.string(),
      projectId: v.string(),
      importedByUser: v.optional(
        v.strictObject({
          id: v.string(),
          email: v.string(),
          firstName: v.string(),
          status: v.string(),
          externalId: v.optional(v.union([v.string(), v.null()])),
          platformId: v.optional(v.union([v.string(), v.null()])),
          platformRole: v.string(),
          lastName: v.string(),
          created: v.string(),
          updated: v.string(),
          lastActiveDate: v.optional(v.union([v.string(), v.null()])),
          imageUrl: v.optional(v.union([v.string(), v.null()])),
        }),
      ),
    }),
  }),
})

export type ProjectReleaseCreatedSchema = v.InferOutput<typeof ProjectReleaseCreatedSchema>

export const TemplateSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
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
  platformId: v.optional(v.union([v.string(), v.null()])),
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
              rows: v.array(v.array(v.strictObject({ fieldId: v.string(), value: v.string() }))),
            }),
            v.null(),
          ]),
        ),
      }),
    ),
  ),
  status: v.picklist(['PUBLISHED', 'ARCHIVED']),
})

export type TemplateSchema = v.InferOutput<typeof TemplateSchema>

export const FolderSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  projectId: v.string(),
  displayName: v.string(),
  displayOrder: v.number(),
})

export type FolderSchema = v.InferOutput<typeof FolderSchema>

export const UserInvitationSchema = v.strictObject({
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
})

export type UserInvitationSchema = v.InferOutput<typeof UserInvitationSchema>

export const ProjectMemberSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
  userId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
  projectId: v.string(),
  projectRoleId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
})

export type ProjectMemberSchema = v.InferOutput<typeof ProjectMemberSchema>

export const ProjectSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  ownerId: v.string(),
  displayName: v.string(),
  platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
  maxConcurrentJobs: v.optional(v.union([v.number(), v.null()])),
  type: v.picklist(['TEAM', 'PERSONAL']),
  icon: v.strictObject({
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
  externalId: v.optional(v.union([v.string(), v.null()])),
  releasesEnabled: v.boolean(),
  metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
  poolId: v.optional(v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()])),
  plan: v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    projectId: v.string(),
    locked: v.optional(v.boolean(), false),
    name: v.string(),
    piecesFilterType: v.picklist(['NONE', 'ALLOWED']),
    pieces: v.array(v.string()),
  }),
  analytics: v.strictObject({
    totalUsers: v.number(),
    activeUsers: v.number(),
    totalFlows: v.number(),
    activeFlows: v.number(),
  }),
})

export type ProjectSchema = v.InferOutput<typeof ProjectSchema>

export const FlowSchema = v.strictObject({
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
})

export type FlowSchema = v.InferOutput<typeof FlowSchema>

export const FlowRunSchema = v.strictObject({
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
  steps: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
  failedStep: v.optional(v.strictObject({ name: v.string(), displayName: v.string() })),
  stepNameToTest: v.optional(v.string()),
  archivedAt: v.optional(v.union([v.string(), v.null()])),
  stepsCount: v.optional(v.number()),
})

export type FlowRunSchema = v.InferOutput<typeof FlowRunSchema>

export const PieceSchema = v.strictObject({
  id: v.optional(v.string()),
  name: v.string(),
  displayName: v.string(),
  logoUrl: v.string(),
  description: v.string(),
  authors: v.array(v.string()),
  platformId: v.optional(v.string()),
  directoryPath: v.optional(v.string()),
  auth: v.optional(
    v.union([
      v.union([
        v.strictObject({
          displayName: v.string(),
          description: v.optional(v.string()),
          username: v.strictObject({
            displayName: v.string(),
            description: v.optional(v.string()),
          }),
          password: v.strictObject({
            displayName: v.string(),
            description: v.optional(v.string()),
          }),
          type: v.literal('BASIC_AUTH'),
          required: v.boolean(),
          defaultValue: v.optional(v.any()),
        }),
        v.strictObject({
          displayName: v.string(),
          description: v.optional(v.string()),
          props: v.record(
            v.string(),
            v.union([
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('SHORT_TEXT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('LONG_TEXT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('NUMBER'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('CHECKBOX'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                options: v.strictObject({
                  disabled: v.optional(v.boolean()),
                  placeholder: v.optional(v.string()),
                  options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                }),
                type: v.literal('STATIC_DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
            ]),
          ),
          type: v.literal('CUSTOM_AUTH'),
          required: v.boolean(),
          defaultValue: v.optional(v.any()),
        }),
        v.strictObject({
          displayName: v.string(),
          description: v.optional(v.string()),
          props: v.optional(
            v.record(
              v.string(),
              v.union([
                v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('SHORT_TEXT'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('SECRET_TEXT'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  options: v.strictObject({
                    disabled: v.optional(v.boolean()),
                    placeholder: v.optional(v.string()),
                    options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                  }),
                  type: v.literal('STATIC_DROPDOWN'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
              ]),
            ),
          ),
          authUrl: v.string(),
          tokenUrl: v.string(),
          scope: v.array(v.string()),
          prompt: v.optional(
            v.union([
              v.literal('none'),
              v.literal('consent'),
              v.literal('login'),
              v.literal('omit'),
            ]),
          ),
          pkce: v.optional(v.boolean()),
          pkceMethod: v.optional(v.union([v.literal('plain'), v.literal('S256')])),
          authorizationMethod: v.optional(v.picklist(['HEADER', 'BODY'])),
          grantType: v.optional(
            v.union([
              v.picklist(['authorization_code', 'client_credentials']),
              v.literal('both_client_credentials_and_authorization_code'),
            ]),
          ),
          extra: v.optional(v.record(v.string(), v.string())),
          type: v.literal('OAUTH2'),
          required: v.boolean(),
          defaultValue: v.optional(v.any()),
        }),
        v.strictObject({
          displayName: v.string(),
          description: v.optional(v.string()),
          type: v.literal('SECRET_TEXT'),
          required: v.boolean(),
          defaultValue: v.optional(v.any()),
        }),
      ]),
      v.array(
        v.union([
          v.strictObject({
            displayName: v.string(),
            description: v.optional(v.string()),
            username: v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
            }),
            password: v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
            }),
            type: v.literal('BASIC_AUTH'),
            required: v.boolean(),
            defaultValue: v.optional(v.any()),
          }),
          v.strictObject({
            displayName: v.string(),
            description: v.optional(v.string()),
            props: v.record(
              v.string(),
              v.union([
                v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('SHORT_TEXT'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('LONG_TEXT'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('NUMBER'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('CHECKBOX'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  options: v.strictObject({
                    disabled: v.optional(v.boolean()),
                    placeholder: v.optional(v.string()),
                    options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                  }),
                  type: v.literal('STATIC_DROPDOWN'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
              ]),
            ),
            type: v.literal('CUSTOM_AUTH'),
            required: v.boolean(),
            defaultValue: v.optional(v.any()),
          }),
          v.strictObject({
            displayName: v.string(),
            description: v.optional(v.string()),
            props: v.optional(
              v.record(
                v.string(),
                v.union([
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SHORT_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SECRET_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.strictObject({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                ]),
              ),
            ),
            authUrl: v.string(),
            tokenUrl: v.string(),
            scope: v.array(v.string()),
            prompt: v.optional(
              v.union([
                v.literal('none'),
                v.literal('consent'),
                v.literal('login'),
                v.literal('omit'),
              ]),
            ),
            pkce: v.optional(v.boolean()),
            pkceMethod: v.optional(v.union([v.literal('plain'), v.literal('S256')])),
            authorizationMethod: v.optional(v.picklist(['HEADER', 'BODY'])),
            grantType: v.optional(
              v.union([
                v.picklist(['authorization_code', 'client_credentials']),
                v.literal('both_client_credentials_and_authorization_code'),
              ]),
            ),
            extra: v.optional(v.record(v.string(), v.string())),
            type: v.literal('OAUTH2'),
            required: v.boolean(),
            defaultValue: v.optional(v.any()),
          }),
          v.strictObject({
            displayName: v.string(),
            description: v.optional(v.string()),
            type: v.literal('SECRET_TEXT'),
            required: v.boolean(),
            defaultValue: v.optional(v.any()),
          }),
        ]),
      ),
    ]),
  ),
  version: v.string(),
  categories: v.optional(
    v.array(
      v.picklist([
        'ARTIFICIAL_INTELLIGENCE',
        'COMMUNICATION',
        'COMMERCE',
        'CORE',
        'UNIVERSAL_AI',
        'FLOW_CONTROL',
        'BUSINESS_INTELLIGENCE',
        'ACCOUNTING',
        'PRODUCTIVITY',
        'CONTENT_AND_FILES',
        'DEVELOPER_TOOLS',
        'CUSTOMER_SUPPORT',
        'FORMS_AND_SURVEYS',
        'HUMAN_RESOURCES',
        'PAYMENT_PROCESSING',
        'MARKETING',
        'SALES_AND_CRM',
      ]),
    ),
  ),
  minimumSupportedRelease: v.optional(v.string()),
  maximumSupportedRelease: v.optional(v.string()),
  i18n: v.optional(v.record(v.string(), v.record(v.string(), v.string()))),
  actions: v.record(
    v.string(),
    v.strictObject({
      name: v.string(),
      displayName: v.string(),
      description: v.string(),
      props: v.record(
        v.string(),
        v.union([
          v.union([
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('SHORT_TEXT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('LONG_TEXT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('MARKDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('CHECKBOX'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              options: v.strictObject({
                disabled: v.optional(v.boolean()),
                placeholder: v.optional(v.string()),
                options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
              }),
              type: v.literal('STATIC_DROPDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              options: v.strictObject({
                disabled: v.optional(v.boolean()),
                placeholder: v.optional(v.string()),
                options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
              }),
              type: v.literal('STATIC_MULTI_SELECT_DROPDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('DROPDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
              refreshers: v.array(v.string()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('MULTI_SELECT_DROPDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
              refreshers: v.array(v.string()),
            }),
            v.strictObject({
              refreshers: v.array(v.string()),
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('DYNAMIC'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('NUMBER'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              properties: v.record(
                v.string(),
                v.union([
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SHORT_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('LONG_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.strictObject({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('MULTI_SELECT_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                    refreshers: v.array(v.string()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.strictObject({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('CHECKBOX'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('NUMBER'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('FILE'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('DATE_TIME'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                ]),
              ),
              type: v.literal('ARRAY'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('OBJECT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('JSON'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('DATE_TIME'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('FILE'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('COLOR'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
          ]),
          v.union([
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              username: v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
              }),
              password: v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
              }),
              type: v.literal('BASIC_AUTH'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              props: v.record(
                v.string(),
                v.union([
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SHORT_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('LONG_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('NUMBER'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('CHECKBOX'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.strictObject({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                ]),
              ),
              type: v.literal('CUSTOM_AUTH'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              props: v.optional(
                v.record(
                  v.string(),
                  v.union([
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SHORT_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SECRET_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.strictObject({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                  ]),
                ),
              ),
              authUrl: v.string(),
              tokenUrl: v.string(),
              scope: v.array(v.string()),
              prompt: v.optional(
                v.union([
                  v.literal('none'),
                  v.literal('consent'),
                  v.literal('login'),
                  v.literal('omit'),
                ]),
              ),
              pkce: v.optional(v.boolean()),
              pkceMethod: v.optional(v.union([v.literal('plain'), v.literal('S256')])),
              authorizationMethod: v.optional(v.picklist(['HEADER', 'BODY'])),
              grantType: v.optional(
                v.union([
                  v.picklist(['authorization_code', 'client_credentials']),
                  v.literal('both_client_credentials_and_authorization_code'),
                ]),
              ),
              extra: v.optional(v.record(v.string(), v.string())),
              type: v.literal('OAUTH2'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('SECRET_TEXT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
          ]),
        ]),
      ),
      requireAuth: v.boolean(),
      errorHandlingOptions: v.optional(
        v.strictObject({
          retryOnFailure: v.partial(
            v.strictObject({ defaultValue: v.boolean(), hide: v.boolean() }),
          ),
          continueOnFailure: v.partial(
            v.strictObject({ defaultValue: v.boolean(), hide: v.boolean() }),
          ),
        }),
      ),
    }),
  ),
  triggers: v.record(
    v.string(),
    v.strictObject({
      name: v.string(),
      displayName: v.string(),
      description: v.string(),
      props: v.record(
        v.string(),
        v.union([
          v.union([
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('SHORT_TEXT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('LONG_TEXT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('MARKDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('CHECKBOX'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              options: v.strictObject({
                disabled: v.optional(v.boolean()),
                placeholder: v.optional(v.string()),
                options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
              }),
              type: v.literal('STATIC_DROPDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              options: v.strictObject({
                disabled: v.optional(v.boolean()),
                placeholder: v.optional(v.string()),
                options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
              }),
              type: v.literal('STATIC_MULTI_SELECT_DROPDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('DROPDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
              refreshers: v.array(v.string()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('MULTI_SELECT_DROPDOWN'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
              refreshers: v.array(v.string()),
            }),
            v.strictObject({
              refreshers: v.array(v.string()),
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('DYNAMIC'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('NUMBER'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              properties: v.record(
                v.string(),
                v.union([
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SHORT_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('LONG_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.strictObject({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('MULTI_SELECT_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                    refreshers: v.array(v.string()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.strictObject({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('CHECKBOX'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('NUMBER'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('FILE'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('DATE_TIME'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                ]),
              ),
              type: v.literal('ARRAY'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('OBJECT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('JSON'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('DATE_TIME'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('FILE'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('COLOR'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
          ]),
          v.union([
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              username: v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
              }),
              password: v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
              }),
              type: v.literal('BASIC_AUTH'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              props: v.record(
                v.string(),
                v.union([
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SHORT_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('LONG_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('NUMBER'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('CHECKBOX'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.strictObject({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                ]),
              ),
              type: v.literal('CUSTOM_AUTH'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              props: v.optional(
                v.record(
                  v.string(),
                  v.union([
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SHORT_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SECRET_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.strictObject({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                  ]),
                ),
              ),
              authUrl: v.string(),
              tokenUrl: v.string(),
              scope: v.array(v.string()),
              prompt: v.optional(
                v.union([
                  v.literal('none'),
                  v.literal('consent'),
                  v.literal('login'),
                  v.literal('omit'),
                ]),
              ),
              pkce: v.optional(v.boolean()),
              pkceMethod: v.optional(v.union([v.literal('plain'), v.literal('S256')])),
              authorizationMethod: v.optional(v.picklist(['HEADER', 'BODY'])),
              grantType: v.optional(
                v.union([
                  v.picklist(['authorization_code', 'client_credentials']),
                  v.literal('both_client_credentials_and_authorization_code'),
                ]),
              ),
              extra: v.optional(v.record(v.string(), v.string())),
              type: v.literal('OAUTH2'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('SECRET_TEXT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
          ]),
        ]),
      ),
      errorHandlingOptions: v.optional(
        v.strictObject({
          retryOnFailure: v.partial(
            v.strictObject({ defaultValue: v.boolean(), hide: v.boolean() }),
          ),
          continueOnFailure: v.partial(
            v.strictObject({ defaultValue: v.boolean(), hide: v.boolean() }),
          ),
        }),
      ),
      type: v.picklist(['POLLING', 'WEBHOOK', 'APP_WEBHOOK', 'MANUAL']),
      sampleData: v.any(),
      handshakeConfiguration: v.optional(v.any()),
      renewConfiguration: v.optional(
        v.union([
          v.strictObject({ strategy: v.literal('CRON'), cronExpression: v.string() }),
          v.strictObject({ strategy: v.literal('NONE') }),
        ]),
      ),
      testStrategy: v.picklist(['SIMULATION', 'TEST_FUNCTION']),
    }),
  ),
})

export type PieceSchema = v.InferOutput<typeof PieceSchema>

export const GitRepoSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  remoteUrl: v.string(),
  branch: v.string(),
  branchType: v.picklist(['PRODUCTION', 'DEVELOPMENT']),
  projectId: v.string(),
  slug: v.string(),
})

export type GitRepoSchema = v.InferOutput<typeof GitRepoSchema>

export const ProjectReleaseSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  projectId: v.string(),
  name: v.string(),
  description: v.optional(v.union([v.string(), v.null()])),
  importedBy: v.optional(v.union([v.string(), v.null()])),
  fileId: v.string(),
  type: v.picklist(['GIT', 'PROJECT', 'ROLLBACK']),
  importedByUser: v.optional(UserSchema),
})

export type ProjectReleaseSchema = v.InferOutput<typeof ProjectReleaseSchema>

export const EmbeddingSchema = v.strictObject({
  allowedEmbedOrigins: v.pipe(
    v.array(v.pipe(v.string(), v.url(), v.maxCodePoints(300))),
    v.minLength(1),
    v.maxLength(50),
  ),
})

export type EmbeddingSchema = v.InferOutput<typeof EmbeddingSchema>

export const VariableInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  name: v.string(),
  projectId: v.string(),
  platformId: v.string(),
  ownerId: v.optional(v.union([v.string(), v.null()])),
  owner: v.optional(v.union([UserInputSchema, v.null()])),
  metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
})

export type VariableInputSchema = v.InferOutput<typeof VariableInputSchema>

export const VariableSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  name: v.string(),
  projectId: v.string(),
  platformId: v.string(),
  ownerId: v.optional(v.union([v.string(), v.null()])),
  owner: v.optional(v.union([UserSchema, v.null()])),
  metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
})

export type VariableSchema = v.InferOutput<typeof VariableSchema>

export const AuditLogRetentionUpdatedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('audit.log.retention.updated'),
  data: v.object({
    previousRetentionDays: v.union([v.number(), v.null()]),
    retentionDays: v.union([v.number(), v.null()]),
    instanceLimitDays: v.union([v.number(), v.null()]),
  }),
})

export type AuditLogRetentionUpdatedInputSchema = v.InferOutput<
  typeof AuditLogRetentionUpdatedInputSchema
>

export const AuditLogRetentionUpdatedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('audit.log.retention.updated'),
  data: v.strictObject({
    previousRetentionDays: v.union([v.number(), v.null()]),
    retentionDays: v.union([v.number(), v.null()]),
    instanceLimitDays: v.union([v.number(), v.null()]),
  }),
})

export type AuditLogRetentionUpdatedSchema = v.InferOutput<typeof AuditLogRetentionUpdatedSchema>

export const AuthenticationEmailEnabledInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('authentication.email.enabled'),
  data: v.partial(v.object({})),
})

export type AuthenticationEmailEnabledInputSchema = v.InferOutput<
  typeof AuthenticationEmailEnabledInputSchema
>

export const AuthenticationEmailEnabledSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('authentication.email.enabled'),
  data: v.partial(v.strictObject({})),
})

export type AuthenticationEmailEnabledSchema = v.InferOutput<
  typeof AuthenticationEmailEnabledSchema
>

export const AuthenticationEmailDisabledInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('authentication.email.disabled'),
  data: v.partial(v.object({})),
})

export type AuthenticationEmailDisabledInputSchema = v.InferOutput<
  typeof AuthenticationEmailDisabledInputSchema
>

export const AuthenticationEmailDisabledSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('authentication.email.disabled'),
  data: v.partial(v.strictObject({})),
})

export type AuthenticationEmailDisabledSchema = v.InferOutput<
  typeof AuthenticationEmailDisabledSchema
>

export const AuthenticationGoogleEnabledInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('authentication.google.enabled'),
  data: v.partial(v.object({})),
})

export type AuthenticationGoogleEnabledInputSchema = v.InferOutput<
  typeof AuthenticationGoogleEnabledInputSchema
>

export const AuthenticationGoogleEnabledSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('authentication.google.enabled'),
  data: v.partial(v.strictObject({})),
})

export type AuthenticationGoogleEnabledSchema = v.InferOutput<
  typeof AuthenticationGoogleEnabledSchema
>

export const AuthenticationGoogleDisabledInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('authentication.google.disabled'),
  data: v.partial(v.object({})),
})

export type AuthenticationGoogleDisabledInputSchema = v.InferOutput<
  typeof AuthenticationGoogleDisabledInputSchema
>

export const AuthenticationGoogleDisabledSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('authentication.google.disabled'),
  data: v.partial(v.strictObject({})),
})

export type AuthenticationGoogleDisabledSchema = v.InferOutput<
  typeof AuthenticationGoogleDisabledSchema
>

export const AuthenticationAllowedDomainAddedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('authentication.allowed.domain.added'),
  data: v.object({ domain: v.string() }),
})

export type AuthenticationAllowedDomainAddedInputSchema = v.InferOutput<
  typeof AuthenticationAllowedDomainAddedInputSchema
>

export const AuthenticationAllowedDomainAddedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('authentication.allowed.domain.added'),
  data: v.strictObject({ domain: v.string() }),
})

export type AuthenticationAllowedDomainAddedSchema = v.InferOutput<
  typeof AuthenticationAllowedDomainAddedSchema
>

export const AuthenticationAllowedDomainRemovedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('authentication.allowed.domain.removed'),
  data: v.object({ domain: v.string() }),
})

export type AuthenticationAllowedDomainRemovedInputSchema = v.InferOutput<
  typeof AuthenticationAllowedDomainRemovedInputSchema
>

export const AuthenticationAllowedDomainRemovedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('authentication.allowed.domain.removed'),
  data: v.strictObject({ domain: v.string() }),
})

export type AuthenticationAllowedDomainRemovedSchema = v.InferOutput<
  typeof AuthenticationAllowedDomainRemovedSchema
>

export const AuthenticationAllowedDomainEnforcementEnabledInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('authentication.allowed.domain.enforcement.enabled'),
  data: v.partial(v.object({})),
})

export type AuthenticationAllowedDomainEnforcementEnabledInputSchema = v.InferOutput<
  typeof AuthenticationAllowedDomainEnforcementEnabledInputSchema
>

export const AuthenticationAllowedDomainEnforcementEnabledSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('authentication.allowed.domain.enforcement.enabled'),
  data: v.partial(v.strictObject({})),
})

export type AuthenticationAllowedDomainEnforcementEnabledSchema = v.InferOutput<
  typeof AuthenticationAllowedDomainEnforcementEnabledSchema
>

export const AuthenticationAllowedDomainEnforcementDisabledInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('authentication.allowed.domain.enforcement.disabled'),
  data: v.partial(v.object({})),
})

export type AuthenticationAllowedDomainEnforcementDisabledInputSchema = v.InferOutput<
  typeof AuthenticationAllowedDomainEnforcementDisabledInputSchema
>

export const AuthenticationAllowedDomainEnforcementDisabledSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('authentication.allowed.domain.enforcement.disabled'),
  data: v.partial(v.strictObject({})),
})

export type AuthenticationAllowedDomainEnforcementDisabledSchema = v.InferOutput<
  typeof AuthenticationAllowedDomainEnforcementDisabledSchema
>

export const SsoDomainAddedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.domain.added'),
  data: v.object({ domain: v.string() }),
})

export type SsoDomainAddedInputSchema = v.InferOutput<typeof SsoDomainAddedInputSchema>

export const SsoDomainAddedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.domain.added'),
  data: v.strictObject({ domain: v.string() }),
})

export type SsoDomainAddedSchema = v.InferOutput<typeof SsoDomainAddedSchema>

export const SsoDomainVerifiedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.domain.verified'),
  data: v.object({ domain: v.string() }),
})

export type SsoDomainVerifiedInputSchema = v.InferOutput<typeof SsoDomainVerifiedInputSchema>

export const SsoDomainVerifiedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.domain.verified'),
  data: v.strictObject({ domain: v.string() }),
})

export type SsoDomainVerifiedSchema = v.InferOutput<typeof SsoDomainVerifiedSchema>

export const SsoDomainVerificationCancelledInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.domain.verification.cancelled'),
  data: v.object({ domain: v.string() }),
})

export type SsoDomainVerificationCancelledInputSchema = v.InferOutput<
  typeof SsoDomainVerificationCancelledInputSchema
>

export const SsoDomainVerificationCancelledSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.domain.verification.cancelled'),
  data: v.strictObject({ domain: v.string() }),
})

export type SsoDomainVerificationCancelledSchema = v.InferOutput<
  typeof SsoDomainVerificationCancelledSchema
>

export const SsoDomainRemovedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.domain.removed'),
  data: v.object({ domain: v.string() }),
})

export type SsoDomainRemovedInputSchema = v.InferOutput<typeof SsoDomainRemovedInputSchema>

export const SsoDomainRemovedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.domain.removed'),
  data: v.strictObject({ domain: v.string() }),
})

export type SsoDomainRemovedSchema = v.InferOutput<typeof SsoDomainRemovedSchema>

export const SsoDomainExpiredInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.domain.expired'),
  data: v.object({ domain: v.string() }),
})

export type SsoDomainExpiredInputSchema = v.InferOutput<typeof SsoDomainExpiredInputSchema>

export const SsoDomainExpiredSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.domain.expired'),
  data: v.strictObject({ domain: v.string() }),
})

export type SsoDomainExpiredSchema = v.InferOutput<typeof SsoDomainExpiredSchema>

export const SsoSamlConnectedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.saml.connected'),
  data: v.partial(v.object({})),
})

export type SsoSamlConnectedInputSchema = v.InferOutput<typeof SsoSamlConnectedInputSchema>

export const SsoSamlConnectedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.saml.connected'),
  data: v.partial(v.strictObject({})),
})

export type SsoSamlConnectedSchema = v.InferOutput<typeof SsoSamlConnectedSchema>

export const SsoSamlReplacedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.saml.replaced'),
  data: v.partial(v.object({})),
})

export type SsoSamlReplacedInputSchema = v.InferOutput<typeof SsoSamlReplacedInputSchema>

export const SsoSamlReplacedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.saml.replaced'),
  data: v.partial(v.strictObject({})),
})

export type SsoSamlReplacedSchema = v.InferOutput<typeof SsoSamlReplacedSchema>

export const SsoSamlDisabledInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.saml.disabled'),
  data: v.partial(v.object({})),
})

export type SsoSamlDisabledInputSchema = v.InferOutput<typeof SsoSamlDisabledInputSchema>

export const SsoSamlDisabledSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.saml.disabled'),
  data: v.partial(v.strictObject({})),
})

export type SsoSamlDisabledSchema = v.InferOutput<typeof SsoSamlDisabledSchema>

export const SsoSamlEnabledSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.saml.enabled'),
  data: v.partial(v.strictObject({})),
})

export type SsoSamlEnabledSchema = v.InferOutput<typeof SsoSamlEnabledSchema>

export const SsoSamlRemovedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('sso.saml.removed'),
  data: v.partial(v.strictObject({})),
})

export type SsoSamlRemovedSchema = v.InferOutput<typeof SsoSamlRemovedSchema>

export const AgentActionExecutedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('agent.action.executed'),
  data: v.strictObject({
    source: v.picklist(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
    conversation: v.optional(
      v.strictObject({
        id: v.string(),
        source: v.picklist(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
      }),
    ),
    agent: v.optional(v.strictObject({ id: v.string(), displayName: v.optional(v.string()) })),
    flow: v.optional(v.strictObject({ id: v.string(), runId: v.string() })),
    action: v.union([
      v.strictObject({
        kind: v.literal('PIECE'),
        pieceName: v.string(),
        pieceDisplayName: v.string(),
        actionName: v.string(),
        displayName: v.string(),
      }),
      v.strictObject({ kind: v.literal('FLOW'), flowId: v.string(), displayName: v.string() }),
    ]),
    outcome: v.optional(v.picklist(['SUCCEEDED', 'FAILED'])),
    connection: v.optional(
      v.strictObject({ externalId: v.string(), label: v.optional(v.string()) }),
    ),
  }),
})

export type AgentActionExecutedSchema = v.InferOutput<typeof AgentActionExecutedSchema>

export const FlowApprovalRequestedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.approval.requested'),
  data: v.object({
    approvalRequestId: v.string(),
    flowId: v.string(),
    flowVersionId: v.string(),
    flowDisplayName: v.optional(v.string()),
    rejectionReason: v.optional(v.union([v.string(), v.null()])),
  }),
})

export type FlowApprovalRequestedInputSchema = v.InferOutput<
  typeof FlowApprovalRequestedInputSchema
>

export const FlowApprovalRequestedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.approval.requested'),
  data: v.strictObject({
    approvalRequestId: v.string(),
    flowId: v.string(),
    flowVersionId: v.string(),
    flowDisplayName: v.optional(v.string()),
    rejectionReason: v.optional(v.union([v.string(), v.null()])),
  }),
})

export type FlowApprovalRequestedSchema = v.InferOutput<typeof FlowApprovalRequestedSchema>

export const FlowApprovalGrantedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.approval.granted'),
  data: v.object({
    approvalRequestId: v.string(),
    flowId: v.string(),
    flowVersionId: v.string(),
    flowDisplayName: v.optional(v.string()),
    rejectionReason: v.optional(v.union([v.string(), v.null()])),
  }),
})

export type FlowApprovalGrantedInputSchema = v.InferOutput<typeof FlowApprovalGrantedInputSchema>

export const FlowApprovalGrantedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.approval.granted'),
  data: v.strictObject({
    approvalRequestId: v.string(),
    flowId: v.string(),
    flowVersionId: v.string(),
    flowDisplayName: v.optional(v.string()),
    rejectionReason: v.optional(v.union([v.string(), v.null()])),
  }),
})

export type FlowApprovalGrantedSchema = v.InferOutput<typeof FlowApprovalGrantedSchema>

export const FlowApprovalRejectedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.approval.rejected'),
  data: v.object({
    approvalRequestId: v.string(),
    flowId: v.string(),
    flowVersionId: v.string(),
    flowDisplayName: v.optional(v.string()),
    rejectionReason: v.optional(v.union([v.string(), v.null()])),
  }),
})

export type FlowApprovalRejectedInputSchema = v.InferOutput<typeof FlowApprovalRejectedInputSchema>

export const FlowApprovalRejectedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.approval.rejected'),
  data: v.strictObject({
    approvalRequestId: v.string(),
    flowId: v.string(),
    flowVersionId: v.string(),
    flowDisplayName: v.optional(v.string()),
    rejectionReason: v.optional(v.union([v.string(), v.null()])),
  }),
})

export type FlowApprovalRejectedSchema = v.InferOutput<typeof FlowApprovalRejectedSchema>

export const FlowApprovalWithdrawnInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.approval.withdrawn'),
  data: v.object({
    approvalRequestId: v.string(),
    flowId: v.string(),
    flowVersionId: v.string(),
    flowDisplayName: v.optional(v.string()),
    rejectionReason: v.optional(v.union([v.string(), v.null()])),
  }),
})

export type FlowApprovalWithdrawnInputSchema = v.InferOutput<
  typeof FlowApprovalWithdrawnInputSchema
>

export const FlowApprovalWithdrawnSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.approval.withdrawn'),
  data: v.strictObject({
    approvalRequestId: v.string(),
    flowId: v.string(),
    flowVersionId: v.string(),
    flowDisplayName: v.optional(v.string()),
    rejectionReason: v.optional(v.union([v.string(), v.null()])),
  }),
})

export type FlowApprovalWithdrawnSchema = v.InferOutput<typeof FlowApprovalWithdrawnSchema>

export const FlowPiecesUpgradedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.pieces.upgraded'),
  data: v.object({
    flowId: v.string(),
    flowVersionId: v.string(),
    steps: v.array(
      v.object({
        stepName: v.string(),
        actionOrTriggerName: v.string(),
        decision: v.picklist(['UPGRADED', 'KEPT']),
        prevVersion: v.string(),
        newVersion: v.optional(v.union([v.string(), v.null()])),
      }),
    ),
  }),
})

export type FlowPiecesUpgradedInputSchema = v.InferOutput<typeof FlowPiecesUpgradedInputSchema>

export const FlowPiecesUpgradedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.pieces.upgraded'),
  data: v.strictObject({
    flowId: v.string(),
    flowVersionId: v.string(),
    steps: v.array(
      v.strictObject({
        stepName: v.string(),
        actionOrTriggerName: v.string(),
        decision: v.picklist(['UPGRADED', 'KEPT']),
        prevVersion: v.string(),
        newVersion: v.optional(v.union([v.string(), v.null()])),
      }),
    ),
  }),
})

export type FlowPiecesUpgradedSchema = v.InferOutput<typeof FlowPiecesUpgradedSchema>

export const FlowPiecesRevertedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.pieces.reverted'),
  data: v.object({
    flowId: v.string(),
    flowVersionId: v.string(),
    steps: v.array(
      v.object({
        stepName: v.string(),
        actionOrTriggerName: v.string(),
        prevVersion: v.string(),
        newVersion: v.string(),
      }),
    ),
  }),
})

export type FlowPiecesRevertedInputSchema = v.InferOutput<typeof FlowPiecesRevertedInputSchema>

export const FlowPiecesRevertedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.pieces.reverted'),
  data: v.strictObject({
    flowId: v.string(),
    flowVersionId: v.string(),
    steps: v.array(
      v.strictObject({
        stepName: v.string(),
        actionOrTriggerName: v.string(),
        prevVersion: v.string(),
        newVersion: v.string(),
      }),
    ),
  }),
})

export type FlowPiecesRevertedSchema = v.InferOutput<typeof FlowPiecesRevertedSchema>

export const FlowRunResumedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.run.resumed'),
  data: v.object({
    flowRun: v.object({
      id: v.string(),
      startTime: v.optional(v.union([v.string(), v.null()])),
      finishTime: v.optional(v.union([v.string(), v.null()])),
      duration: v.optional(v.number()),
      triggeredBy: v.optional(v.string()),
      environment: v.string(),
      flowId: v.string(),
      flowVersionId: v.string(),
      stepNameToTest: v.optional(v.union([v.string(), v.null()])),
      flowDisplayName: v.optional(v.string()),
      status: v.string(),
    }),
    project: v.optional(v.object({ displayName: v.string() })),
  }),
})

export type FlowRunResumedInputSchema = v.InferOutput<typeof FlowRunResumedInputSchema>

export const FlowRunResumedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('flow.run.resumed'),
  data: v.strictObject({
    flowRun: v.strictObject({
      id: v.string(),
      startTime: v.optional(v.union([v.string(), v.null()])),
      finishTime: v.optional(v.union([v.string(), v.null()])),
      duration: v.optional(v.number()),
      triggeredBy: v.optional(v.string()),
      environment: v.string(),
      flowId: v.string(),
      flowVersionId: v.string(),
      stepNameToTest: v.optional(v.union([v.string(), v.null()])),
      flowDisplayName: v.optional(v.string()),
      status: v.string(),
    }),
    project: v.optional(v.strictObject({ displayName: v.string() })),
  }),
})

export type FlowRunResumedSchema = v.InferOutput<typeof FlowRunResumedSchema>

export const AgentCreatedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('agent.created'),
  data: v.object({
    agent: v.object({
      id: v.string(),
      displayName: v.string(),
      publishedDigest: v.optional(v.string()),
      publishedToolNames: v.optional(v.array(v.string())),
    }),
  }),
})

export type AgentCreatedInputSchema = v.InferOutput<typeof AgentCreatedInputSchema>

export const AgentCreatedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('agent.created'),
  data: v.strictObject({
    agent: v.strictObject({
      id: v.string(),
      displayName: v.string(),
      publishedDigest: v.optional(v.string()),
      publishedToolNames: v.optional(v.array(v.string())),
    }),
  }),
})

export type AgentCreatedSchema = v.InferOutput<typeof AgentCreatedSchema>

export const AgentUpdatedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('agent.updated'),
  data: v.object({
    agent: v.object({
      id: v.string(),
      displayName: v.string(),
      publishedDigest: v.optional(v.string()),
      publishedToolNames: v.optional(v.array(v.string())),
    }),
  }),
})

export type AgentUpdatedInputSchema = v.InferOutput<typeof AgentUpdatedInputSchema>

export const AgentUpdatedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('agent.updated'),
  data: v.strictObject({
    agent: v.strictObject({
      id: v.string(),
      displayName: v.string(),
      publishedDigest: v.optional(v.string()),
      publishedToolNames: v.optional(v.array(v.string())),
    }),
  }),
})

export type AgentUpdatedSchema = v.InferOutput<typeof AgentUpdatedSchema>

export const AgentDeletedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('agent.deleted'),
  data: v.object({
    agent: v.object({
      id: v.string(),
      displayName: v.string(),
      publishedDigest: v.optional(v.string()),
      publishedToolNames: v.optional(v.array(v.string())),
    }),
  }),
})

export type AgentDeletedInputSchema = v.InferOutput<typeof AgentDeletedInputSchema>

export const AgentDeletedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('agent.deleted'),
  data: v.strictObject({
    agent: v.strictObject({
      id: v.string(),
      displayName: v.string(),
      publishedDigest: v.optional(v.string()),
      publishedToolNames: v.optional(v.array(v.string())),
    }),
  }),
})

export type AgentDeletedSchema = v.InferOutput<typeof AgentDeletedSchema>

export const AgentPublishedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('agent.published'),
  data: v.object({
    agent: v.object({
      id: v.string(),
      displayName: v.string(),
      publishedDigest: v.optional(v.string()),
      publishedToolNames: v.optional(v.array(v.string())),
    }),
  }),
})

export type AgentPublishedInputSchema = v.InferOutput<typeof AgentPublishedInputSchema>

export const AgentPublishedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('agent.published'),
  data: v.strictObject({
    agent: v.strictObject({
      id: v.string(),
      displayName: v.string(),
      publishedDigest: v.optional(v.string()),
      publishedToolNames: v.optional(v.array(v.string())),
    }),
  }),
})

export type AgentPublishedSchema = v.InferOutput<typeof AgentPublishedSchema>

export const AgentUnpublishedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('agent.unpublished'),
  data: v.object({
    agent: v.object({
      id: v.string(),
      displayName: v.string(),
      publishedDigest: v.optional(v.string()),
      publishedToolNames: v.optional(v.array(v.string())),
    }),
  }),
})

export type AgentUnpublishedInputSchema = v.InferOutput<typeof AgentUnpublishedInputSchema>

export const AgentUnpublishedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('agent.unpublished'),
  data: v.strictObject({
    agent: v.strictObject({
      id: v.string(),
      displayName: v.string(),
      publishedDigest: v.optional(v.string()),
      publishedToolNames: v.optional(v.array(v.string())),
    }),
  }),
})

export type AgentUnpublishedSchema = v.InferOutput<typeof AgentUnpublishedSchema>

export const VariableUpsertedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('variable.upserted'),
  data: v.object({
    variable: v.object({
      id: v.string(),
      name: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(v.object({ displayName: v.string() })),
  }),
})

export type VariableUpsertedInputSchema = v.InferOutput<typeof VariableUpsertedInputSchema>

export const VariableUpsertedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('variable.upserted'),
  data: v.strictObject({
    variable: v.strictObject({
      id: v.string(),
      name: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(v.strictObject({ displayName: v.string() })),
  }),
})

export type VariableUpsertedSchema = v.InferOutput<typeof VariableUpsertedSchema>

export const VariableDeletedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('variable.deleted'),
  data: v.object({
    variable: v.object({
      id: v.string(),
      name: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(v.object({ displayName: v.string() })),
  }),
})

export type VariableDeletedInputSchema = v.InferOutput<typeof VariableDeletedInputSchema>

export const VariableDeletedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('variable.deleted'),
  data: v.strictObject({
    variable: v.strictObject({
      id: v.string(),
      name: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(v.strictObject({ displayName: v.string() })),
  }),
})

export type VariableDeletedSchema = v.InferOutput<typeof VariableDeletedSchema>

export const VariableValueRevealedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('variable.value.revealed'),
  data: v.object({
    variable: v.object({
      id: v.string(),
      name: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(v.object({ displayName: v.string() })),
  }),
})

export type VariableValueRevealedInputSchema = v.InferOutput<
  typeof VariableValueRevealedInputSchema
>

export const VariableValueRevealedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('variable.value.revealed'),
  data: v.strictObject({
    variable: v.strictObject({
      id: v.string(),
      name: v.string(),
      created: v.string(),
      updated: v.string(),
    }),
    project: v.optional(v.strictObject({ displayName: v.string() })),
  }),
})

export type VariableValueRevealedSchema = v.InferOutput<typeof VariableValueRevealedSchema>

export const ProjectRoleUpdatedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('project.role.updated'),
  data: v.object({
    projectRole: v.object({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      name: v.string(),
      permissions: v.array(v.string()),
      platformId: v.optional(v.union([v.string(), v.null()])),
    }),
  }),
})

export type ProjectRoleUpdatedInputSchema = v.InferOutput<typeof ProjectRoleUpdatedInputSchema>

export const ProjectRoleUpdatedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('project.role.updated'),
  data: v.strictObject({
    projectRole: v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      name: v.string(),
      permissions: v.array(v.string()),
      platformId: v.optional(v.union([v.string(), v.null()])),
    }),
  }),
})

export type ProjectRoleUpdatedSchema = v.InferOutput<typeof ProjectRoleUpdatedSchema>

export const ProjectRoleDeletedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('project.role.deleted'),
  data: v.object({
    projectRole: v.object({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      name: v.string(),
      permissions: v.array(v.string()),
      platformId: v.optional(v.union([v.string(), v.null()])),
    }),
  }),
})

export type ProjectRoleDeletedInputSchema = v.InferOutput<typeof ProjectRoleDeletedInputSchema>

export const ProjectRoleDeletedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('project.role.deleted'),
  data: v.strictObject({
    projectRole: v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      name: v.string(),
      permissions: v.array(v.string()),
      platformId: v.optional(v.union([v.string(), v.null()])),
    }),
  }),
})

export type ProjectRoleDeletedSchema = v.InferOutput<typeof ProjectRoleDeletedSchema>

export const ProjectReplacedInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('project.replaced'),
  data: v.object({
    sourceActivepiecesVersion: v.string(),
    applied: v.object({
      flowsCreated: v.number(),
      flowsUpdated: v.number(),
      flowsDeleted: v.number(),
      flowsUnchanged: v.number(),
      tablesCreated: v.number(),
      tablesUpdated: v.number(),
      tablesDeleted: v.number(),
      tablesUnchanged: v.number(),
      foldersCreated: v.number(),
      foldersUpdated: v.number(),
      foldersDeleted: v.number(),
      foldersUnchanged: v.number(),
      connectionsCreated: v.number(),
      connectionsUpdated: v.number(),
      connectionsUnchanged: v.number(),
    }),
    failedCount: v.number(),
    outcome: v.picklist(['SUCCESS', 'PARTIAL_FAILURE']),
    durationMs: v.number(),
  }),
})

export type ProjectReplacedInputSchema = v.InferOutput<typeof ProjectReplacedInputSchema>

export const ProjectReplacedSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.string(),
  projectId: v.optional(v.string()),
  projectDisplayName: v.optional(v.string()),
  userId: v.optional(v.string()),
  userEmail: v.optional(v.string()),
  ip: v.optional(v.string()),
  action: v.literal('project.replaced'),
  data: v.strictObject({
    sourceActivepiecesVersion: v.string(),
    applied: v.strictObject({
      flowsCreated: v.number(),
      flowsUpdated: v.number(),
      flowsDeleted: v.number(),
      flowsUnchanged: v.number(),
      tablesCreated: v.number(),
      tablesUpdated: v.number(),
      tablesDeleted: v.number(),
      tablesUnchanged: v.number(),
      foldersCreated: v.number(),
      foldersUpdated: v.number(),
      foldersDeleted: v.number(),
      foldersUnchanged: v.number(),
      connectionsCreated: v.number(),
      connectionsUpdated: v.number(),
      connectionsUnchanged: v.number(),
    }),
    failedCount: v.number(),
    outcome: v.picklist(['SUCCESS', 'PARTIAL_FAILURE']),
    durationMs: v.number(),
  }),
})

export type ProjectReplacedSchema = v.InferOutput<typeof ProjectReplacedSchema>
