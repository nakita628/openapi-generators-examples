import * as z from 'zod'

export const UserSchema = z.strictObject({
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
})

export type UserSchema = z.infer<typeof UserSchema>

export const AppConnectionSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  externalId: z.string(),
  displayName: z.string(),
  type: z.enum([
    'OAUTH2',
    'PLATFORM_OAUTH2',
    'CLOUD_OAUTH2',
    'SECRET_TEXT',
    'BASIC_AUTH',
    'CUSTOM_AUTH',
    'NO_AUTH',
  ]),
  pieceName: z.string(),
  projectIds: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)),
  platformId: z.union([z.string(), z.null()]).exactOptional(),
  scope: z.enum(['PROJECT', 'PLATFORM']),
  status: z.enum(['ACTIVE', 'MISSING', 'ERROR']),
  ownerId: z.union([z.string(), z.null()]).exactOptional(),
  owner: z.union([UserSchema, z.null()]).exactOptional(),
  metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  flowIds: z.union([z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)), z.null()]).exactOptional(),
  pieceVersion: z.string(),
  preSelectForNewProjects: z.boolean(),
  usingSecretManager: z.boolean(),
})

export type AppConnectionSchema = z.infer<typeof AppConnectionSchema>

export const GlobalConnectionSchema = AppConnectionSchema

export type GlobalConnectionSchema = z.infer<typeof GlobalConnectionSchema>

export const FlowCreatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.created'),
  data: z.object({
    flow: z.object({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .object({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowCreatedInputSchema = z.infer<typeof FlowCreatedInputSchema>

export const FlowUpdatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.updated'),
  data: z.object({
    flow: z.object({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.object({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    request: z.xor([
      z
        .object({
          type: z.literal('MOVE_ACTION'),
          request: z.object({
            name: z.string(),
            newParentStep: z.string(),
            stepLocationRelativeToNewParent: z
              .enum([
                'AFTER',
                'INSIDE_LOOP',
                'INSIDE_BATCH',
                'INSIDE_BRANCH',
                'INSIDE_ON_SUCCESS_BRANCH',
                'INSIDE_ON_FAILURE_BRANCH',
              ])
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
        .object({ type: z.literal('USE_AS_DRAFT'), request: z.object({ versionId: z.string() }) })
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
        .object({ type: z.literal('CHANGE_NAME'), request: z.object({ displayName: z.string() }) })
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
                  useDeno: z.boolean().exactOptional(),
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
                type: z.literal('PROCESS_IN_BATCHES'),
              }),
              z.object({
                settings: z.object({
                  customLogoUrl: z.string().exactOptional(),
                  items: z.string(),
                  batchSize: z.number().default(10).exactOptional(),
                  timeoutSeconds: z.number().exactOptional(),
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
            z.intersection(
              z.object({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('AI_ROUTER'),
              }),
              z.object({
                settings: z.object({
                  customLogoUrl: z.string().exactOptional(),
                  text: z.string(),
                  question: z.string(),
                  branches: z.array(
                    z.union([
                      z.object({
                        branchType: z.literal('CONDITION'),
                        branchName: z.string(),
                        description: z.string().exactOptional(),
                      }),
                      z.object({
                        branchType: z.literal('FALLBACK'),
                        branchName: z.string(),
                        description: z.string().exactOptional(),
                      }),
                    ]),
                  ),
                  matchMode: z.enum(['BEST_MATCH', 'ALL_MATCHES']).exactOptional(),
                  minConfidence: z.number().min(0).max(1).exactOptional(),
                  model: z.string().exactOptional(),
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
              .enum([
                'AFTER',
                'INSIDE_LOOP',
                'INSIDE_BATCH',
                'INSIDE_BRANCH',
                'INSIDE_ON_SUCCESS_BRANCH',
                'INSIDE_ON_FAILURE_BRANCH',
              ])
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
                    useDeno: z.boolean().exactOptional(),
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
                  type: z.literal('PROCESS_IN_BATCHES'),
                }),
                z.object({
                  settings: z.object({
                    customLogoUrl: z.string().exactOptional(),
                    items: z.string(),
                    batchSize: z.number().default(10).exactOptional(),
                    timeoutSeconds: z.number().exactOptional(),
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
              z.intersection(
                z.object({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('AI_ROUTER'),
                }),
                z.object({
                  settings: z.object({
                    customLogoUrl: z.string().exactOptional(),
                    text: z.string(),
                    question: z.string(),
                    branches: z.array(
                      z.union([
                        z.object({
                          branchType: z.literal('CONDITION'),
                          branchName: z.string(),
                          description: z.string().exactOptional(),
                        }),
                        z.object({
                          branchType: z.literal('FALLBACK'),
                          branchName: z.string(),
                          description: z.string().exactOptional(),
                        }),
                      ]),
                    ),
                    matchMode: z.enum(['BEST_MATCH', 'ALL_MATCHES']).exactOptional(),
                    minConfidence: z.number().min(0).max(1).exactOptional(),
                    model: z.string().exactOptional(),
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
            description: z.string().exactOptional(),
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
          request: z.object({ timeSavedPerRun: z.union([z.number(), z.null()]).exactOptional() }),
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
    reason: z.string().exactOptional(),
    project: z
      .object({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowUpdatedInputSchema = z.infer<typeof FlowUpdatedInputSchema>

export const FlowDeletedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.deleted'),
  data: z.object({
    flow: z.object({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.object({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .object({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowDeletedInputSchema = z.infer<typeof FlowDeletedInputSchema>

export const FlowPublishedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.published'),
  data: z.object({
    flow: z.object({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.object({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .object({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowPublishedInputSchema = z.infer<typeof FlowPublishedInputSchema>

export const FlowActivatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.activated'),
  data: z.object({
    flow: z.object({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.object({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .object({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowActivatedInputSchema = z.infer<typeof FlowActivatedInputSchema>

export const FlowDeactivatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.deactivated'),
  data: z.object({
    flow: z.object({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.object({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .object({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowDeactivatedInputSchema = z.infer<typeof FlowDeactivatedInputSchema>

export const ConnectionUpsertedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('connection.upserted'),
  data: z.object({
    connection: z.object({
      displayName: z.string(),
      externalId: z.string(),
      pieceName: z.string(),
      status: z.string(),
      type: z.string(),
      id: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type ConnectionUpsertedInputSchema = z.infer<typeof ConnectionUpsertedInputSchema>

export const ConnectionDeletedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('connection.deleted'),
  data: z.object({
    connection: z.object({
      displayName: z.string(),
      externalId: z.string(),
      pieceName: z.string(),
      status: z.string(),
      type: z.string(),
      id: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type ConnectionDeletedInputSchema = z.infer<typeof ConnectionDeletedInputSchema>

export const FolderCreatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('folder.created'),
  data: z.object({
    folder: z.object({
      id: z.string(),
      displayName: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type FolderCreatedInputSchema = z.infer<typeof FolderCreatedInputSchema>

export const FolderUpdatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('folder.updated'),
  data: z.object({
    folder: z.object({
      id: z.string(),
      displayName: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type FolderUpdatedInputSchema = z.infer<typeof FolderUpdatedInputSchema>

export const FolderDeletedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('folder.deleted'),
  data: z.object({
    folder: z.object({
      id: z.string(),
      displayName: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type FolderDeletedInputSchema = z.infer<typeof FolderDeletedInputSchema>

export const FlowRunStartedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.run.started'),
  data: z.object({
    flowRun: z.object({
      id: z.string(),
      startTime: z.union([z.string(), z.null()]).exactOptional(),
      finishTime: z.union([z.string(), z.null()]).exactOptional(),
      duration: z.number().exactOptional(),
      triggeredBy: z.string().exactOptional(),
      environment: z.string(),
      flowId: z.string(),
      flowVersionId: z.string(),
      stepNameToTest: z.union([z.string(), z.null()]).exactOptional(),
      flowDisplayName: z.string().exactOptional(),
      status: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type FlowRunStartedInputSchema = z.infer<typeof FlowRunStartedInputSchema>

export const FlowRunFinishedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.run.finished'),
  data: z.object({
    flowRun: z.object({
      id: z.string(),
      startTime: z.union([z.string(), z.null()]).exactOptional(),
      finishTime: z.union([z.string(), z.null()]).exactOptional(),
      duration: z.number().exactOptional(),
      triggeredBy: z.string().exactOptional(),
      environment: z.string(),
      flowId: z.string(),
      flowVersionId: z.string(),
      stepNameToTest: z.union([z.string(), z.null()]).exactOptional(),
      flowDisplayName: z.string().exactOptional(),
      status: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type FlowRunFinishedInputSchema = z.infer<typeof FlowRunFinishedInputSchema>

export const FlowRunRetriedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.run.retried'),
  data: z.object({
    flowRun: z.object({
      id: z.string(),
      startTime: z.union([z.string(), z.null()]).exactOptional(),
      finishTime: z.union([z.string(), z.null()]).exactOptional(),
      duration: z.number().exactOptional(),
      triggeredBy: z.string().exactOptional(),
      environment: z.string(),
      flowId: z.string(),
      flowVersionId: z.string(),
      stepNameToTest: z.union([z.string(), z.null()]).exactOptional(),
      flowDisplayName: z.string().exactOptional(),
      status: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type FlowRunRetriedInputSchema = z.infer<typeof FlowRunRetriedInputSchema>

export const AgentActionExecutedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.action.executed'),
  data: z.object({
    source: z.enum(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
    conversation: z
      .object({ id: z.string(), source: z.enum(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']) })
      .exactOptional(),
    agent: z.object({ id: z.string(), displayName: z.string().exactOptional() }).exactOptional(),
    flow: z.object({ id: z.string(), runId: z.string() }).exactOptional(),
    action: z.xor([
      z.object({
        kind: z.literal('PIECE'),
        pieceName: z.string(),
        pieceDisplayName: z.string(),
        actionName: z.string(),
        displayName: z.string(),
      }),
      z.object({ kind: z.literal('FLOW'), flowId: z.string(), displayName: z.string() }),
    ]),
    outcome: z.enum(['SUCCEEDED', 'FAILED']).exactOptional(),
    connection: z
      .object({ externalId: z.string(), label: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export type AgentActionExecutedInputSchema = z.infer<typeof AgentActionExecutedInputSchema>

export const UserSignedUpInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.signed.up'),
  data: z.object({
    source: z
      .union([z.literal('credentials'), z.literal('sso'), z.literal('managed')])
      .exactOptional(),
    method: z.enum(['EMAIL', 'GOOGLE', 'SAML', 'JWT']).exactOptional(),
    user: z
      .object({ email: z.string(), id: z.string(), firstName: z.string(), lastName: z.string() })
      .exactOptional(),
  }),
})

export type UserSignedUpInputSchema = z.infer<typeof UserSignedUpInputSchema>

export const UserSignedInInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.signed.in'),
  data: z.object({
    user: z
      .object({ email: z.string(), id: z.string(), firstName: z.string(), lastName: z.string() })
      .exactOptional(),
    method: z.enum(['EMAIL', 'GOOGLE', 'SAML', 'JWT']).exactOptional(),
  }),
})

export type UserSignedInInputSchema = z.infer<typeof UserSignedInInputSchema>

export const UserPasswordResetInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.password.reset'),
  data: z.object({
    user: z
      .object({ email: z.string(), id: z.string(), firstName: z.string(), lastName: z.string() })
      .exactOptional(),
  }),
})

export type UserPasswordResetInputSchema = z.infer<typeof UserPasswordResetInputSchema>

export const UserInvitationSentInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.invitation.sent'),
  data: z.object({
    invitation: z.object({
      id: z.string(),
      email: z.string(),
      type: z.enum(['PLATFORM', 'PROJECT']),
      platformRole: z.union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()]).exactOptional(),
      projectId: z.union([z.string(), z.null()]).exactOptional(),
    }),
    projectRole: z
      .union([z.object({ id: z.string(), name: z.string() }), z.null()])
      .exactOptional(),
  }),
})

export type UserInvitationSentInputSchema = z.infer<typeof UserInvitationSentInputSchema>

export const UserInvitationAcceptedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.invitation.accepted'),
  data: z.object({
    invitation: z.object({
      id: z.string(),
      email: z.string(),
      type: z.enum(['PLATFORM', 'PROJECT']),
      platformRole: z.union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()]).exactOptional(),
      projectId: z.union([z.string(), z.null()]).exactOptional(),
    }),
    projectRole: z
      .union([z.object({ id: z.string(), name: z.string() }), z.null()])
      .exactOptional(),
  }),
})

export type UserInvitationAcceptedInputSchema = z.infer<typeof UserInvitationAcceptedInputSchema>

export const UserInvitationDeletedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.invitation.deleted'),
  data: z.object({
    invitation: z.object({
      id: z.string(),
      email: z.string(),
      type: z.enum(['PLATFORM', 'PROJECT']),
      platformRole: z.union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()]).exactOptional(),
      projectId: z.union([z.string(), z.null()]).exactOptional(),
    }),
    projectRole: z
      .union([z.object({ id: z.string(), name: z.string() }), z.null()])
      .exactOptional(),
  }),
})

export type UserInvitationDeletedInputSchema = z.infer<typeof UserInvitationDeletedInputSchema>

export const UserEmailVerifiedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.email.verified'),
  data: z.object({
    user: z
      .object({ email: z.string(), id: z.string(), firstName: z.string(), lastName: z.string() })
      .exactOptional(),
  }),
})

export type UserEmailVerifiedInputSchema = z.infer<typeof UserEmailVerifiedInputSchema>

export const SigningKeyCreatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.union([z.literal('signing.key.created')]),
  data: z.object({
    signingKey: z.object({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      displayName: z.string(),
    }),
  }),
})

export type SigningKeyCreatedInputSchema = z.infer<typeof SigningKeyCreatedInputSchema>

export const ProjectRoleCreatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.union([
    z.literal('project.role.created'),
    z.literal('project.role.updated'),
    z.literal('project.role.deleted'),
  ]),
  data: z.object({
    projectRole: z.object({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      name: z.string(),
      permissions: z.array(z.string()),
      platformId: z.union([z.string(), z.null()]).exactOptional(),
    }),
  }),
})

export type ProjectRoleCreatedInputSchema = z.infer<typeof ProjectRoleCreatedInputSchema>

export const ProjectReleaseCreatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('project.release.created'),
  data: z.object({
    release: z.object({
      name: z.string(),
      description: z.union([z.string(), z.null()]).exactOptional(),
      type: z.string(),
      projectId: z.string(),
      importedByUser: z
        .object({
          id: z.string(),
          email: z.string(),
          firstName: z.string(),
          status: z.string(),
          externalId: z.union([z.string(), z.null()]).exactOptional(),
          platformId: z.union([z.string(), z.null()]).exactOptional(),
          platformRole: z.string(),
          lastName: z.string(),
          created: z.string(),
          updated: z.string(),
          lastActiveDate: z.union([z.string(), z.null()]).exactOptional(),
          imageUrl: z.union([z.string(), z.null()]).exactOptional(),
        })
        .exactOptional(),
    }),
  }),
})

export type ProjectReleaseCreatedInputSchema = z.infer<typeof ProjectReleaseCreatedInputSchema>

export const TemplateInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  name: z.string(),
  type: z.enum(['OFFICIAL', 'SHARED', 'CUSTOM']),
  summary: z.string(),
  description: z.string(),
  tags: z.array(
    z.object({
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
  platformId: z.union([z.string(), z.null()]).exactOptional(),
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
                z.object({ type: z.enum(['MANUAL', 'DYNAMIC']), schema: z.any().exactOptional() }),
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
  tables: z
    .array(
      z.object({
        name: z.string(),
        externalId: z.string(),
        fields: z.array(
          z.object({
            name: z.string(),
            type: z.string(),
            data: z
              .union([z.object({ options: z.array(z.object({ value: z.string() })) }), z.null()])
              .exactOptional(),
            externalId: z.string(),
          }),
        ),
        status: z.union([z.string(), z.null()]).exactOptional(),
        trigger: z.union([z.string(), z.null()]).exactOptional(),
        data: z
          .union([
            z.object({
              type: z.literal('CSV'),
              rows: z.array(z.array(z.object({ fieldId: z.string(), value: z.string() }))),
            }),
            z.null(),
          ])
          .exactOptional(),
      }),
    )
    .exactOptional(),
  status: z.enum(['PUBLISHED', 'ARCHIVED']),
})

export type TemplateInputSchema = z.infer<typeof TemplateInputSchema>

export const FolderInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  projectId: z.string(),
  displayName: z.string(),
  displayOrder: z.number(),
})

export type FolderInputSchema = z.infer<typeof FolderInputSchema>

export const UserInputSchema = z.object({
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
})

export type UserInputSchema = z.infer<typeof UserInputSchema>

export const UserInvitationInputSchema = z.object({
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
      z.object({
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
})

export type UserInvitationInputSchema = z.infer<typeof UserInvitationInputSchema>

export const ProjectMemberInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
  userId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
  projectId: z.string(),
  projectRoleId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
})

export type ProjectMemberInputSchema = z.infer<typeof ProjectMemberInputSchema>

export const ProjectInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  ownerId: z.string(),
  displayName: z.string(),
  platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
  maxConcurrentJobs: z.union([z.number(), z.null()]).exactOptional(),
  type: z.enum(['TEAM', 'PERSONAL']),
  icon: z.object({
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
  }),
  externalId: z.union([z.string(), z.null()]).exactOptional(),
  releasesEnabled: z.boolean(),
  metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  poolId: z.union([z.string().regex(/^[0-9a-zA-Z]{21}$/), z.null()]).exactOptional(),
  plan: z.object({
    id: z.string(),
    created: z.string(),
    updated: z.string(),
    projectId: z.string(),
    locked: z.boolean().default(false).exactOptional(),
    name: z.string(),
    piecesFilterType: z.enum(['NONE', 'ALLOWED']),
    pieces: z.array(z.string()),
  }),
  analytics: z.object({
    totalUsers: z.number(),
    activeUsers: z.number(),
    totalFlows: z.number(),
    activeFlows: z.number(),
  }),
})

export type ProjectInputSchema = z.infer<typeof ProjectInputSchema>

export const FlowInputSchema = z.object({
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
})

export type FlowInputSchema = z.infer<typeof FlowInputSchema>

export const FlowRunInputSchema = z.object({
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
  flowVersion: z.object({ displayName: z.string().exactOptional() }).exactOptional(),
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
  steps: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  failedStep: z.object({ name: z.string(), displayName: z.string() }).exactOptional(),
  stepNameToTest: z.string().exactOptional(),
  archivedAt: z.union([z.string(), z.null()]).exactOptional(),
  stepsCount: z.number().exactOptional(),
})

export type FlowRunInputSchema = z.infer<typeof FlowRunInputSchema>

export const AppConnectionInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  externalId: z.string(),
  displayName: z.string(),
  type: z.enum([
    'OAUTH2',
    'PLATFORM_OAUTH2',
    'CLOUD_OAUTH2',
    'SECRET_TEXT',
    'BASIC_AUTH',
    'CUSTOM_AUTH',
    'NO_AUTH',
  ]),
  pieceName: z.string(),
  projectIds: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)),
  platformId: z.union([z.string(), z.null()]).exactOptional(),
  scope: z.enum(['PROJECT', 'PLATFORM']),
  status: z.enum(['ACTIVE', 'MISSING', 'ERROR']),
  ownerId: z.union([z.string(), z.null()]).exactOptional(),
  owner: z.union([UserInputSchema, z.null()]).exactOptional(),
  metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  flowIds: z.union([z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)), z.null()]).exactOptional(),
  pieceVersion: z.string(),
  preSelectForNewProjects: z.boolean(),
  usingSecretManager: z.boolean(),
})

export type AppConnectionInputSchema = z.infer<typeof AppConnectionInputSchema>

export const PieceInputSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string(),
  displayName: z.string(),
  logoUrl: z.string(),
  description: z.string(),
  authors: z.array(z.string()),
  platformId: z.string().exactOptional(),
  directoryPath: z.string().exactOptional(),
  auth: z
    .union([
      z.union([
        z.object({
          displayName: z.string(),
          description: z.string().exactOptional(),
          username: z.object({ displayName: z.string(), description: z.string().exactOptional() }),
          password: z.object({ displayName: z.string(), description: z.string().exactOptional() }),
          type: z.literal('BASIC_AUTH'),
          required: z.boolean(),
          defaultValue: z.any().exactOptional(),
        }),
        z.object({
          displayName: z.string(),
          description: z.string().exactOptional(),
          props: z.record(
            z.string(),
            z.union([
              z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
                type: z.literal('SHORT_TEXT'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
              z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
                type: z.literal('LONG_TEXT'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
              z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
                type: z.literal('NUMBER'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
              z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
                type: z.literal('CHECKBOX'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
              z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
                options: z.object({
                  disabled: z.boolean().exactOptional(),
                  placeholder: z.string().exactOptional(),
                  options: z.array(z.object({ label: z.string(), value: z.any() })),
                }),
                type: z.literal('STATIC_DROPDOWN'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
            ]),
          ),
          type: z.literal('CUSTOM_AUTH'),
          required: z.boolean(),
          defaultValue: z.any().exactOptional(),
        }),
        z.object({
          displayName: z.string(),
          description: z.string().exactOptional(),
          props: z
            .record(
              z.string(),
              z.union([
                z.object({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('SHORT_TEXT'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.object({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('SECRET_TEXT'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.object({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  options: z.object({
                    disabled: z.boolean().exactOptional(),
                    placeholder: z.string().exactOptional(),
                    options: z.array(z.object({ label: z.string(), value: z.any() })),
                  }),
                  type: z.literal('STATIC_DROPDOWN'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
              ]),
            )
            .exactOptional(),
          authUrl: z.string(),
          tokenUrl: z.string(),
          scope: z.array(z.string()),
          prompt: z
            .union([z.literal('none'), z.literal('consent'), z.literal('login'), z.literal('omit')])
            .exactOptional(),
          pkce: z.boolean().exactOptional(),
          pkceMethod: z.union([z.literal('plain'), z.literal('S256')]).exactOptional(),
          authorizationMethod: z.enum(['HEADER', 'BODY']).exactOptional(),
          grantType: z
            .union([
              z.enum(['authorization_code', 'client_credentials']),
              z.literal('both_client_credentials_and_authorization_code'),
            ])
            .exactOptional(),
          extra: z.record(z.string(), z.string()).exactOptional(),
          type: z.literal('OAUTH2'),
          required: z.boolean(),
          defaultValue: z.any().exactOptional(),
        }),
        z.object({
          displayName: z.string(),
          description: z.string().exactOptional(),
          type: z.literal('SECRET_TEXT'),
          required: z.boolean(),
          defaultValue: z.any().exactOptional(),
        }),
      ]),
      z.array(
        z.union([
          z.object({
            displayName: z.string(),
            description: z.string().exactOptional(),
            username: z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
            }),
            password: z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
            }),
            type: z.literal('BASIC_AUTH'),
            required: z.boolean(),
            defaultValue: z.any().exactOptional(),
          }),
          z.object({
            displayName: z.string(),
            description: z.string().exactOptional(),
            props: z.record(
              z.string(),
              z.union([
                z.object({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('SHORT_TEXT'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.object({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('LONG_TEXT'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.object({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('NUMBER'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.object({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('CHECKBOX'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.object({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  options: z.object({
                    disabled: z.boolean().exactOptional(),
                    placeholder: z.string().exactOptional(),
                    options: z.array(z.object({ label: z.string(), value: z.any() })),
                  }),
                  type: z.literal('STATIC_DROPDOWN'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
              ]),
            ),
            type: z.literal('CUSTOM_AUTH'),
            required: z.boolean(),
            defaultValue: z.any().exactOptional(),
          }),
          z.object({
            displayName: z.string(),
            description: z.string().exactOptional(),
            props: z
              .record(
                z.string(),
                z.union([
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SECRET_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.object({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.object({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              )
              .exactOptional(),
            authUrl: z.string(),
            tokenUrl: z.string(),
            scope: z.array(z.string()),
            prompt: z
              .union([
                z.literal('none'),
                z.literal('consent'),
                z.literal('login'),
                z.literal('omit'),
              ])
              .exactOptional(),
            pkce: z.boolean().exactOptional(),
            pkceMethod: z.union([z.literal('plain'), z.literal('S256')]).exactOptional(),
            authorizationMethod: z.enum(['HEADER', 'BODY']).exactOptional(),
            grantType: z
              .union([
                z.enum(['authorization_code', 'client_credentials']),
                z.literal('both_client_credentials_and_authorization_code'),
              ])
              .exactOptional(),
            extra: z.record(z.string(), z.string()).exactOptional(),
            type: z.literal('OAUTH2'),
            required: z.boolean(),
            defaultValue: z.any().exactOptional(),
          }),
          z.object({
            displayName: z.string(),
            description: z.string().exactOptional(),
            type: z.literal('SECRET_TEXT'),
            required: z.boolean(),
            defaultValue: z.any().exactOptional(),
          }),
        ]),
      ),
    ])
    .exactOptional(),
  version: z.string(),
  categories: z
    .array(
      z.enum([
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
    )
    .exactOptional(),
  minimumSupportedRelease: z.string().exactOptional(),
  maximumSupportedRelease: z.string().exactOptional(),
  i18n: z.record(z.string(), z.record(z.string(), z.string())).exactOptional(),
  actions: z.record(
    z.string(),
    z.object({
      name: z.string(),
      displayName: z.string(),
      description: z.string(),
      props: z.record(
        z.string(),
        z.union([
          z.union([
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('SHORT_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('LONG_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('MARKDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('CHECKBOX'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              options: z.object({
                disabled: z.boolean().exactOptional(),
                placeholder: z.string().exactOptional(),
                options: z.array(z.object({ label: z.string(), value: z.any() })),
              }),
              type: z.literal('STATIC_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              options: z.object({
                disabled: z.boolean().exactOptional(),
                placeholder: z.string().exactOptional(),
                options: z.array(z.object({ label: z.string(), value: z.any() })),
              }),
              type: z.literal('STATIC_MULTI_SELECT_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
              refreshers: z.array(z.string()),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('MULTI_SELECT_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
              refreshers: z.array(z.string()),
            }),
            z.object({
              refreshers: z.array(z.string()),
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DYNAMIC'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('NUMBER'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              properties: z.record(
                z.string(),
                z.union([
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('LONG_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.object({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.object({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('MULTI_SELECT_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                    refreshers: z.array(z.string()),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.object({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.object({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('CHECKBOX'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('NUMBER'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('FILE'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('DATE_TIME'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              ),
              type: z.literal('ARRAY'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('OBJECT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('JSON'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DATE_TIME'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('FILE'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('COLOR'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
          ]),
          z.union([
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              username: z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
              }),
              password: z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
              }),
              type: z.literal('BASIC_AUTH'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              props: z.record(
                z.string(),
                z.union([
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('LONG_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('NUMBER'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('CHECKBOX'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.object({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.object({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              ),
              type: z.literal('CUSTOM_AUTH'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              props: z
                .record(
                  z.string(),
                  z.union([
                    z.object({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      type: z.literal('SHORT_TEXT'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                    z.object({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      type: z.literal('SECRET_TEXT'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                    z.object({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      options: z.object({
                        disabled: z.boolean().exactOptional(),
                        placeholder: z.string().exactOptional(),
                        options: z.array(z.object({ label: z.string(), value: z.any() })),
                      }),
                      type: z.literal('STATIC_DROPDOWN'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                  ]),
                )
                .exactOptional(),
              authUrl: z.string(),
              tokenUrl: z.string(),
              scope: z.array(z.string()),
              prompt: z
                .union([
                  z.literal('none'),
                  z.literal('consent'),
                  z.literal('login'),
                  z.literal('omit'),
                ])
                .exactOptional(),
              pkce: z.boolean().exactOptional(),
              pkceMethod: z.union([z.literal('plain'), z.literal('S256')]).exactOptional(),
              authorizationMethod: z.enum(['HEADER', 'BODY']).exactOptional(),
              grantType: z
                .union([
                  z.enum(['authorization_code', 'client_credentials']),
                  z.literal('both_client_credentials_and_authorization_code'),
                ])
                .exactOptional(),
              extra: z.record(z.string(), z.string()).exactOptional(),
              type: z.literal('OAUTH2'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('SECRET_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
          ]),
        ]),
      ),
      requireAuth: z.boolean(),
      errorHandlingOptions: z
        .object({
          retryOnFailure: z.object({
            defaultValue: z.boolean().exactOptional(),
            hide: z.boolean().exactOptional(),
          }),
          continueOnFailure: z.object({
            defaultValue: z.boolean().exactOptional(),
            hide: z.boolean().exactOptional(),
          }),
        })
        .exactOptional(),
    }),
  ),
  triggers: z.record(
    z.string(),
    z.object({
      name: z.string(),
      displayName: z.string(),
      description: z.string(),
      props: z.record(
        z.string(),
        z.union([
          z.union([
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('SHORT_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('LONG_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('MARKDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('CHECKBOX'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              options: z.object({
                disabled: z.boolean().exactOptional(),
                placeholder: z.string().exactOptional(),
                options: z.array(z.object({ label: z.string(), value: z.any() })),
              }),
              type: z.literal('STATIC_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              options: z.object({
                disabled: z.boolean().exactOptional(),
                placeholder: z.string().exactOptional(),
                options: z.array(z.object({ label: z.string(), value: z.any() })),
              }),
              type: z.literal('STATIC_MULTI_SELECT_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
              refreshers: z.array(z.string()),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('MULTI_SELECT_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
              refreshers: z.array(z.string()),
            }),
            z.object({
              refreshers: z.array(z.string()),
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DYNAMIC'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('NUMBER'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              properties: z.record(
                z.string(),
                z.union([
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('LONG_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.object({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.object({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('MULTI_SELECT_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                    refreshers: z.array(z.string()),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.object({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.object({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('CHECKBOX'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('NUMBER'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('FILE'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('DATE_TIME'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              ),
              type: z.literal('ARRAY'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('OBJECT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('JSON'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DATE_TIME'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('FILE'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('COLOR'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
          ]),
          z.union([
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              username: z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
              }),
              password: z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
              }),
              type: z.literal('BASIC_AUTH'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              props: z.record(
                z.string(),
                z.union([
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('LONG_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('NUMBER'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('CHECKBOX'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.object({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.object({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              ),
              type: z.literal('CUSTOM_AUTH'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              props: z
                .record(
                  z.string(),
                  z.union([
                    z.object({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      type: z.literal('SHORT_TEXT'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                    z.object({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      type: z.literal('SECRET_TEXT'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                    z.object({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      options: z.object({
                        disabled: z.boolean().exactOptional(),
                        placeholder: z.string().exactOptional(),
                        options: z.array(z.object({ label: z.string(), value: z.any() })),
                      }),
                      type: z.literal('STATIC_DROPDOWN'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                  ]),
                )
                .exactOptional(),
              authUrl: z.string(),
              tokenUrl: z.string(),
              scope: z.array(z.string()),
              prompt: z
                .union([
                  z.literal('none'),
                  z.literal('consent'),
                  z.literal('login'),
                  z.literal('omit'),
                ])
                .exactOptional(),
              pkce: z.boolean().exactOptional(),
              pkceMethod: z.union([z.literal('plain'), z.literal('S256')]).exactOptional(),
              authorizationMethod: z.enum(['HEADER', 'BODY']).exactOptional(),
              grantType: z
                .union([
                  z.enum(['authorization_code', 'client_credentials']),
                  z.literal('both_client_credentials_and_authorization_code'),
                ])
                .exactOptional(),
              extra: z.record(z.string(), z.string()).exactOptional(),
              type: z.literal('OAUTH2'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('SECRET_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
          ]),
        ]),
      ),
      errorHandlingOptions: z
        .object({
          retryOnFailure: z.object({
            defaultValue: z.boolean().exactOptional(),
            hide: z.boolean().exactOptional(),
          }),
          continueOnFailure: z.object({
            defaultValue: z.boolean().exactOptional(),
            hide: z.boolean().exactOptional(),
          }),
        })
        .exactOptional(),
      type: z.enum(['POLLING', 'WEBHOOK', 'APP_WEBHOOK', 'MANUAL']),
      sampleData: z.any(),
      handshakeConfiguration: z.any().exactOptional(),
      renewConfiguration: z
        .union([
          z.object({ strategy: z.literal('CRON'), cronExpression: z.string() }),
          z.object({ strategy: z.literal('NONE') }),
        ])
        .exactOptional(),
      testStrategy: z.enum(['SIMULATION', 'TEST_FUNCTION']),
    }),
  ),
})

export type PieceInputSchema = z.infer<typeof PieceInputSchema>

export const GitRepoInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  remoteUrl: z.string(),
  branch: z.string(),
  branchType: z.enum(['PRODUCTION', 'DEVELOPMENT']),
  projectId: z.string(),
  slug: z.string(),
})

export type GitRepoInputSchema = z.infer<typeof GitRepoInputSchema>

export const ProjectReleaseInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  projectId: z.string(),
  name: z.string(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  importedBy: z.union([z.string(), z.null()]).exactOptional(),
  fileId: z.string(),
  type: z.enum(['GIT', 'PROJECT', 'ROLLBACK']),
  importedByUser: UserInputSchema.exactOptional(),
})

export type ProjectReleaseInputSchema = z.infer<typeof ProjectReleaseInputSchema>

export const EmbeddingInputSchema = z.object({
  allowedEmbedOrigins: z.array(z.url().max(300)).min(1).max(50),
})

export type EmbeddingInputSchema = z.infer<typeof EmbeddingInputSchema>

export const FlowCreatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.created'),
  data: z.strictObject({
    flow: z.strictObject({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .strictObject({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowCreatedSchema = z.infer<typeof FlowCreatedSchema>

export const FlowUpdatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.updated'),
  data: z.strictObject({
    flow: z.strictObject({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    request: z.xor([
      z
        .strictObject({
          type: z.literal('MOVE_ACTION'),
          request: z.strictObject({
            name: z.string(),
            newParentStep: z.string(),
            stepLocationRelativeToNewParent: z
              .enum([
                'AFTER',
                'INSIDE_LOOP',
                'INSIDE_BATCH',
                'INSIDE_BRANCH',
                'INSIDE_ON_SUCCESS_BRANCH',
                'INSIDE_ON_FAILURE_BRANCH',
              ])
              .exactOptional(),
            branchIndex: z.number().exactOptional(),
          }),
        })
        .meta({ description: 'Move Action' }),
      z
        .strictObject({
          type: z.literal('CHANGE_STATUS'),
          request: z.strictObject({ status: z.enum(['ENABLED', 'DISABLED']) }),
        })
        .meta({ description: 'Change Status' }),
      z
        .strictObject({
          type: z.literal('LOCK_AND_PUBLISH'),
          request: z.strictObject({ status: z.enum(['ENABLED', 'DISABLED']).exactOptional() }),
        })
        .meta({ description: 'Lock and Publish' }),
      z
        .strictObject({
          type: z.literal('USE_AS_DRAFT'),
          request: z.strictObject({ versionId: z.string() }),
        })
        .meta({ description: 'Copy as Draft' }),
      z
        .strictObject({ type: z.literal('LOCK_FLOW'), request: z.strictObject({}) })
        .meta({ description: 'Lock Flow' }),
      z
        .strictObject({
          type: z.literal('IMPORT_FLOW'),
          request: z.strictObject({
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
            schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
            notes: z
              .union([
                z.array(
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
                z.null(),
              ])
              .exactOptional(),
          }),
        })
        .meta({ description: 'Import Flow' }),
      z
        .strictObject({
          type: z.literal('CHANGE_NAME'),
          request: z.strictObject({ displayName: z.string() }),
        })
        .meta({ description: 'Change Name' }),
      z
        .strictObject({
          type: z.literal('DELETE_ACTION'),
          request: z.strictObject({ names: z.array(z.string()) }),
        })
        .meta({ description: 'Delete Action' }),
      z
        .strictObject({
          type: z.literal('UPDATE_ACTION'),
          request: z.union([
            z.intersection(
              z.strictObject({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('CODE'),
              }),
              z.strictObject({
                settings: z.strictObject({
                  customLogoUrl: z.string().exactOptional(),
                  sourceCode: z.strictObject({ packageJson: z.string(), code: z.string() }),
                  input: z.record(z.string(), z.any()),
                  errorHandlingOptions: z
                    .strictObject({
                      continueOnFailure: z
                        .strictObject({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                      retryOnFailure: z
                        .strictObject({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  useDeno: z.boolean().exactOptional(),
                }),
              }),
            ),
            z.intersection(
              z.strictObject({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('LOOP_ON_ITEMS'),
              }),
              z.strictObject({
                settings: z.strictObject({
                  customLogoUrl: z.string().exactOptional(),
                  items: z.string(),
                }),
              }),
            ),
            z.intersection(
              z.strictObject({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('PROCESS_IN_BATCHES'),
              }),
              z.strictObject({
                settings: z.strictObject({
                  customLogoUrl: z.string().exactOptional(),
                  items: z.string(),
                  batchSize: z.number().default(10),
                  timeoutSeconds: z.number().exactOptional(),
                  errorHandlingOptions: z
                    .strictObject({
                      continueOnFailure: z
                        .strictObject({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                      retryOnFailure: z
                        .strictObject({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              }),
            ),
            z.intersection(
              z.strictObject({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('PIECE'),
              }),
              z.strictObject({
                settings: z.strictObject({
                  customLogoUrl: z.string().exactOptional(),
                  propertySettings: z.record(
                    z.string(),
                    z.strictObject({
                      type: z.enum(['MANUAL', 'DYNAMIC']),
                      schema: z.any().exactOptional(),
                    }),
                  ),
                  pieceName: z.string(),
                  pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                  actionName: z.string().exactOptional(),
                  input: z.record(z.string(), z.any()),
                  errorHandlingOptions: z
                    .strictObject({
                      continueOnFailure: z
                        .strictObject({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                      retryOnFailure: z
                        .strictObject({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              }),
            ),
            z.intersection(
              z.strictObject({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('ROUTER'),
              }),
              z.strictObject({
                settings: z.strictObject({
                  customLogoUrl: z.string().exactOptional(),
                  branches: z.array(
                    z.union([
                      z.strictObject({
                        conditions: z.array(
                          z.array(
                            z.union([
                              z.strictObject({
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
                              z.strictObject({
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
                              z.strictObject({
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
                              z.strictObject({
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
                      z.strictObject({ branchType: z.literal('FALLBACK'), branchName: z.string() }),
                    ]),
                  ),
                  executionType: z.enum(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                }),
              }),
            ),
            z.intersection(
              z.strictObject({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('AI_ROUTER'),
              }),
              z.strictObject({
                settings: z.strictObject({
                  customLogoUrl: z.string().exactOptional(),
                  text: z.string(),
                  question: z.string(),
                  branches: z.array(
                    z.union([
                      z.strictObject({
                        branchType: z.literal('CONDITION'),
                        branchName: z.string(),
                        description: z.string().exactOptional(),
                      }),
                      z.strictObject({
                        branchType: z.literal('FALLBACK'),
                        branchName: z.string(),
                        description: z.string().exactOptional(),
                      }),
                    ]),
                  ),
                  matchMode: z.enum(['BEST_MATCH', 'ALL_MATCHES']).exactOptional(),
                  minConfidence: z.number().min(0).max(1).exactOptional(),
                  model: z.string().exactOptional(),
                }),
              }),
            ),
          ]),
        })
        .meta({ description: 'Update Action' }),
      z
        .strictObject({
          type: z.literal('ADD_ACTION'),
          request: z.strictObject({
            parentStep: z.string(),
            stepLocationRelativeToParent: z
              .enum([
                'AFTER',
                'INSIDE_LOOP',
                'INSIDE_BATCH',
                'INSIDE_BRANCH',
                'INSIDE_ON_SUCCESS_BRANCH',
                'INSIDE_ON_FAILURE_BRANCH',
              ])
              .exactOptional(),
            branchIndex: z.number().exactOptional(),
            action: z.union([
              z.intersection(
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('CODE'),
                }),
                z.strictObject({
                  settings: z.strictObject({
                    customLogoUrl: z.string().exactOptional(),
                    sourceCode: z.strictObject({ packageJson: z.string(), code: z.string() }),
                    input: z.record(z.string(), z.any()),
                    errorHandlingOptions: z
                      .strictObject({
                        continueOnFailure: z
                          .strictObject({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                        retryOnFailure: z
                          .strictObject({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    useDeno: z.boolean().exactOptional(),
                  }),
                }),
              ),
              z.intersection(
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('LOOP_ON_ITEMS'),
                }),
                z.strictObject({
                  settings: z.strictObject({
                    customLogoUrl: z.string().exactOptional(),
                    items: z.string(),
                  }),
                }),
              ),
              z.intersection(
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('PROCESS_IN_BATCHES'),
                }),
                z.strictObject({
                  settings: z.strictObject({
                    customLogoUrl: z.string().exactOptional(),
                    items: z.string(),
                    batchSize: z.number().default(10),
                    timeoutSeconds: z.number().exactOptional(),
                    errorHandlingOptions: z
                      .strictObject({
                        continueOnFailure: z
                          .strictObject({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                        retryOnFailure: z
                          .strictObject({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                }),
              ),
              z.intersection(
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('PIECE'),
                }),
                z.strictObject({
                  settings: z.strictObject({
                    customLogoUrl: z.string().exactOptional(),
                    propertySettings: z.record(
                      z.string(),
                      z.strictObject({
                        type: z.enum(['MANUAL', 'DYNAMIC']),
                        schema: z.any().exactOptional(),
                      }),
                    ),
                    pieceName: z.string(),
                    pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                    actionName: z.string().exactOptional(),
                    input: z.record(z.string(), z.any()),
                    errorHandlingOptions: z
                      .strictObject({
                        continueOnFailure: z
                          .strictObject({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                        retryOnFailure: z
                          .strictObject({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                }),
              ),
              z.intersection(
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('ROUTER'),
                }),
                z.strictObject({
                  settings: z.strictObject({
                    customLogoUrl: z.string().exactOptional(),
                    branches: z.array(
                      z.union([
                        z.strictObject({
                          conditions: z.array(
                            z.array(
                              z.union([
                                z.strictObject({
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
                                z.strictObject({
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
                                z.strictObject({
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
                                z.strictObject({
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
                        z.strictObject({
                          branchType: z.literal('FALLBACK'),
                          branchName: z.string(),
                        }),
                      ]),
                    ),
                    executionType: z.enum(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                  }),
                }),
              ),
              z.intersection(
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('AI_ROUTER'),
                }),
                z.strictObject({
                  settings: z.strictObject({
                    customLogoUrl: z.string().exactOptional(),
                    text: z.string(),
                    question: z.string(),
                    branches: z.array(
                      z.union([
                        z.strictObject({
                          branchType: z.literal('CONDITION'),
                          branchName: z.string(),
                          description: z.string().exactOptional(),
                        }),
                        z.strictObject({
                          branchType: z.literal('FALLBACK'),
                          branchName: z.string(),
                          description: z.string().exactOptional(),
                        }),
                      ]),
                    ),
                    matchMode: z.enum(['BEST_MATCH', 'ALL_MATCHES']).exactOptional(),
                    minConfidence: z.number().min(0).max(1).exactOptional(),
                    model: z.string().exactOptional(),
                  }),
                }),
              ),
            ]),
          }),
        })
        .meta({ description: 'Add Action' }),
      z
        .strictObject({
          type: z.literal('UPDATE_TRIGGER'),
          request: z.union([
            z.strictObject({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              type: z.literal('EMPTY'),
              settings: z.any(),
            }),
            z.intersection(
              z.strictObject({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                nextAction: z.any().exactOptional(),
                type: z.literal('PIECE_TRIGGER'),
              }),
              z.strictObject({
                settings: z.strictObject({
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
            ),
          ]),
        })
        .meta({ description: 'Update Trigger' }),
      z
        .strictObject({
          type: z.literal('CHANGE_FOLDER'),
          request: z.strictObject({ folderId: z.union([z.string(), z.null()]).exactOptional() }),
        })
        .meta({ description: 'Change Folder' }),
      z
        .strictObject({
          type: z.literal('DUPLICATE_ACTION'),
          request: z.strictObject({ stepName: z.string() }),
        })
        .meta({ description: 'Duplicate Action' }),
      z
        .strictObject({
          type: z.literal('DELETE_BRANCH'),
          request: z.strictObject({ branchIndex: z.number(), stepName: z.string() }),
        })
        .meta({ description: 'Delete Branch' }),
      z
        .strictObject({
          type: z.literal('ADD_BRANCH'),
          request: z.strictObject({
            branchIndex: z.number(),
            stepName: z.string(),
            conditions: z
              .array(
                z.array(
                  z.union([
                    z.strictObject({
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
                    z.strictObject({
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
                    z.strictObject({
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
                    z.strictObject({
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
            description: z.string().exactOptional(),
            branchName: z.string(),
          }),
        })
        .meta({ description: 'Add Branch' }),
      z
        .strictObject({
          type: z.literal('DUPLICATE_BRANCH'),
          request: z.strictObject({ branchIndex: z.number(), stepName: z.string() }),
        })
        .meta({ description: 'Duplicate Branch' }),
      z
        .strictObject({
          type: z.literal('SET_SKIP_ACTION'),
          request: z.strictObject({ names: z.array(z.string()), skip: z.boolean() }),
        })
        .meta({ description: 'Skip Action' }),
      z
        .strictObject({
          type: z.literal('UPDATE_METADATA'),
          request: z.strictObject({
            metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
          }),
        })
        .meta({ description: 'Update Metadata' }),
      z.strictObject({
        type: z.literal('MOVE_BRANCH'),
        request: z.strictObject({
          sourceBranchIndex: z.number(),
          targetBranchIndex: z.number(),
          stepName: z.string(),
        }),
      }),
      z.strictObject({
        type: z.literal('SAVE_SAMPLE_DATA'),
        request: z.strictObject({
          stepName: z.string(),
          payload: z.any(),
          type: z.enum(['INPUT', 'OUTPUT']),
        }),
      }),
      z
        .strictObject({
          type: z.literal('UPDATE_MINUTES_SAVED'),
          request: z.strictObject({
            timeSavedPerRun: z.union([z.number(), z.null()]).exactOptional(),
          }),
        })
        .meta({ description: 'Update Minutes Saved' }),
      z
        .strictObject({
          type: z.literal('UPDATE_OWNER'),
          request: z.strictObject({ ownerId: z.string() }),
        })
        .meta({ description: 'Update Owner' }),
      z
        .strictObject({
          type: z.literal('UPDATE_NOTE'),
          request: z.strictObject({
            id: z.string(),
            content: z.string(),
            ownerId: z.union([z.string(), z.null()]).exactOptional(),
            color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
            position: z.strictObject({ x: z.number(), y: z.number() }),
            size: z.strictObject({ width: z.number(), height: z.number() }),
          }),
        })
        .meta({ description: 'Update Note' }),
      z
        .strictObject({
          type: z.literal('DELETE_NOTE'),
          request: z.strictObject({ id: z.string() }),
        })
        .meta({ description: 'Delete Note' }),
      z
        .strictObject({
          type: z.literal('ADD_NOTE'),
          request: z.strictObject({
            id: z.string(),
            content: z.string(),
            color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
            position: z.strictObject({ x: z.number(), y: z.number() }),
            size: z.strictObject({ width: z.number(), height: z.number() }),
          }),
        })
        .meta({ description: 'Add Note' }),
      z
        .strictObject({
          type: z.literal('UPDATE_SAMPLE_DATA_INFO'),
          request: z.strictObject({
            stepName: z.string(),
            sampleDataSettings: z
              .union([
                z.strictObject({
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
    reason: z.string().exactOptional(),
    project: z
      .strictObject({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowUpdatedSchema = z.infer<typeof FlowUpdatedSchema>

export const FlowDeletedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.deleted'),
  data: z.strictObject({
    flow: z.strictObject({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .strictObject({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowDeletedSchema = z.infer<typeof FlowDeletedSchema>

export const FlowPublishedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.published'),
  data: z.strictObject({
    flow: z.strictObject({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .strictObject({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowPublishedSchema = z.infer<typeof FlowPublishedSchema>

export const FlowActivatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.activated'),
  data: z.strictObject({
    flow: z.strictObject({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .strictObject({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowActivatedSchema = z.infer<typeof FlowActivatedSchema>

export const FlowDeactivatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.deactivated'),
  data: z.strictObject({
    flow: z.strictObject({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .strictObject({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowDeactivatedSchema = z.infer<typeof FlowDeactivatedSchema>

export const ConnectionUpsertedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('connection.upserted'),
  data: z.strictObject({
    connection: z.strictObject({
      displayName: z.string(),
      externalId: z.string(),
      pieceName: z.string(),
      status: z.string(),
      type: z.string(),
      id: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type ConnectionUpsertedSchema = z.infer<typeof ConnectionUpsertedSchema>

export const ConnectionDeletedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('connection.deleted'),
  data: z.strictObject({
    connection: z.strictObject({
      displayName: z.string(),
      externalId: z.string(),
      pieceName: z.string(),
      status: z.string(),
      type: z.string(),
      id: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type ConnectionDeletedSchema = z.infer<typeof ConnectionDeletedSchema>

export const FolderCreatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('folder.created'),
  data: z.strictObject({
    folder: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type FolderCreatedSchema = z.infer<typeof FolderCreatedSchema>

export const FolderUpdatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('folder.updated'),
  data: z.strictObject({
    folder: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type FolderUpdatedSchema = z.infer<typeof FolderUpdatedSchema>

export const FolderDeletedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('folder.deleted'),
  data: z.strictObject({
    folder: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type FolderDeletedSchema = z.infer<typeof FolderDeletedSchema>

export const FlowRunStartedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.run.started'),
  data: z.strictObject({
    flowRun: z.strictObject({
      id: z.string(),
      startTime: z.union([z.string(), z.null()]).exactOptional(),
      finishTime: z.union([z.string(), z.null()]).exactOptional(),
      duration: z.number().exactOptional(),
      triggeredBy: z.string().exactOptional(),
      environment: z.string(),
      flowId: z.string(),
      flowVersionId: z.string(),
      stepNameToTest: z.union([z.string(), z.null()]).exactOptional(),
      flowDisplayName: z.string().exactOptional(),
      status: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type FlowRunStartedSchema = z.infer<typeof FlowRunStartedSchema>

export const FlowRunFinishedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.run.finished'),
  data: z.strictObject({
    flowRun: z.strictObject({
      id: z.string(),
      startTime: z.union([z.string(), z.null()]).exactOptional(),
      finishTime: z.union([z.string(), z.null()]).exactOptional(),
      duration: z.number().exactOptional(),
      triggeredBy: z.string().exactOptional(),
      environment: z.string(),
      flowId: z.string(),
      flowVersionId: z.string(),
      stepNameToTest: z.union([z.string(), z.null()]).exactOptional(),
      flowDisplayName: z.string().exactOptional(),
      status: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type FlowRunFinishedSchema = z.infer<typeof FlowRunFinishedSchema>

export const FlowRunRetriedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.run.retried'),
  data: z.strictObject({
    flowRun: z.strictObject({
      id: z.string(),
      startTime: z.union([z.string(), z.null()]).exactOptional(),
      finishTime: z.union([z.string(), z.null()]).exactOptional(),
      duration: z.number().exactOptional(),
      triggeredBy: z.string().exactOptional(),
      environment: z.string(),
      flowId: z.string(),
      flowVersionId: z.string(),
      stepNameToTest: z.union([z.string(), z.null()]).exactOptional(),
      flowDisplayName: z.string().exactOptional(),
      status: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type FlowRunRetriedSchema = z.infer<typeof FlowRunRetriedSchema>

export const UserSignedUpSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.signed.up'),
  data: z.strictObject({
    source: z
      .union([z.literal('credentials'), z.literal('sso'), z.literal('managed')])
      .exactOptional(),
    method: z.enum(['EMAIL', 'GOOGLE', 'SAML', 'JWT']).exactOptional(),
    user: z
      .strictObject({
        email: z.string(),
        id: z.string(),
        firstName: z.string(),
        lastName: z.string(),
      })
      .exactOptional(),
  }),
})

export type UserSignedUpSchema = z.infer<typeof UserSignedUpSchema>

export const UserSignedInSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.signed.in'),
  data: z.strictObject({
    user: z
      .strictObject({
        email: z.string(),
        id: z.string(),
        firstName: z.string(),
        lastName: z.string(),
      })
      .exactOptional(),
    method: z.enum(['EMAIL', 'GOOGLE', 'SAML', 'JWT']).exactOptional(),
  }),
})

export type UserSignedInSchema = z.infer<typeof UserSignedInSchema>

export const UserPasswordResetSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.password.reset'),
  data: z.strictObject({
    user: z
      .strictObject({
        email: z.string(),
        id: z.string(),
        firstName: z.string(),
        lastName: z.string(),
      })
      .exactOptional(),
  }),
})

export type UserPasswordResetSchema = z.infer<typeof UserPasswordResetSchema>

export const UserInvitationSentSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.invitation.sent'),
  data: z.strictObject({
    invitation: z.strictObject({
      id: z.string(),
      email: z.string(),
      type: z.enum(['PLATFORM', 'PROJECT']),
      platformRole: z.union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()]).exactOptional(),
      projectId: z.union([z.string(), z.null()]).exactOptional(),
    }),
    projectRole: z
      .union([z.strictObject({ id: z.string(), name: z.string() }), z.null()])
      .exactOptional(),
  }),
})

export type UserInvitationSentSchema = z.infer<typeof UserInvitationSentSchema>

export const UserInvitationAcceptedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.invitation.accepted'),
  data: z.strictObject({
    invitation: z.strictObject({
      id: z.string(),
      email: z.string(),
      type: z.enum(['PLATFORM', 'PROJECT']),
      platformRole: z.union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()]).exactOptional(),
      projectId: z.union([z.string(), z.null()]).exactOptional(),
    }),
    projectRole: z
      .union([z.strictObject({ id: z.string(), name: z.string() }), z.null()])
      .exactOptional(),
  }),
})

export type UserInvitationAcceptedSchema = z.infer<typeof UserInvitationAcceptedSchema>

export const UserInvitationDeletedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.invitation.deleted'),
  data: z.strictObject({
    invitation: z.strictObject({
      id: z.string(),
      email: z.string(),
      type: z.enum(['PLATFORM', 'PROJECT']),
      platformRole: z.union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()]).exactOptional(),
      projectId: z.union([z.string(), z.null()]).exactOptional(),
    }),
    projectRole: z
      .union([z.strictObject({ id: z.string(), name: z.string() }), z.null()])
      .exactOptional(),
  }),
})

export type UserInvitationDeletedSchema = z.infer<typeof UserInvitationDeletedSchema>

export const UserEmailVerifiedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.email.verified'),
  data: z.strictObject({
    user: z
      .strictObject({
        email: z.string(),
        id: z.string(),
        firstName: z.string(),
        lastName: z.string(),
      })
      .exactOptional(),
  }),
})

export type UserEmailVerifiedSchema = z.infer<typeof UserEmailVerifiedSchema>

export const SigningKeyCreatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.union([z.literal('signing.key.created')]),
  data: z.strictObject({
    signingKey: z.strictObject({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      displayName: z.string(),
    }),
  }),
})

export type SigningKeyCreatedSchema = z.infer<typeof SigningKeyCreatedSchema>

export const ProjectRoleCreatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.union([
    z.literal('project.role.created'),
    z.literal('project.role.updated'),
    z.literal('project.role.deleted'),
  ]),
  data: z.strictObject({
    projectRole: z.strictObject({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      name: z.string(),
      permissions: z.array(z.string()),
      platformId: z.union([z.string(), z.null()]).exactOptional(),
    }),
  }),
})

export type ProjectRoleCreatedSchema = z.infer<typeof ProjectRoleCreatedSchema>

export const ProjectReleaseCreatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('project.release.created'),
  data: z.strictObject({
    release: z.strictObject({
      name: z.string(),
      description: z.union([z.string(), z.null()]).exactOptional(),
      type: z.string(),
      projectId: z.string(),
      importedByUser: z
        .strictObject({
          id: z.string(),
          email: z.string(),
          firstName: z.string(),
          status: z.string(),
          externalId: z.union([z.string(), z.null()]).exactOptional(),
          platformId: z.union([z.string(), z.null()]).exactOptional(),
          platformRole: z.string(),
          lastName: z.string(),
          created: z.string(),
          updated: z.string(),
          lastActiveDate: z.union([z.string(), z.null()]).exactOptional(),
          imageUrl: z.union([z.string(), z.null()]).exactOptional(),
        })
        .exactOptional(),
    }),
  }),
})

export type ProjectReleaseCreatedSchema = z.infer<typeof ProjectReleaseCreatedSchema>

export const TemplateSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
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
  platformId: z.union([z.string(), z.null()]).exactOptional(),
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
              rows: z.array(z.array(z.strictObject({ fieldId: z.string(), value: z.string() }))),
            }),
            z.null(),
          ])
          .exactOptional(),
      }),
    )
    .exactOptional(),
  status: z.enum(['PUBLISHED', 'ARCHIVED']),
})

export type TemplateSchema = z.infer<typeof TemplateSchema>

export const FolderSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  projectId: z.string(),
  displayName: z.string(),
  displayOrder: z.number(),
})

export type FolderSchema = z.infer<typeof FolderSchema>

export const UserInvitationSchema = z.strictObject({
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
})

export type UserInvitationSchema = z.infer<typeof UserInvitationSchema>

export const ProjectMemberSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
  userId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
  projectId: z.string(),
  projectRoleId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
})

export type ProjectMemberSchema = z.infer<typeof ProjectMemberSchema>

export const ProjectSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  ownerId: z.string(),
  displayName: z.string(),
  platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
  maxConcurrentJobs: z.union([z.number(), z.null()]).exactOptional(),
  type: z.enum(['TEAM', 'PERSONAL']),
  icon: z.strictObject({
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
  }),
  externalId: z.union([z.string(), z.null()]).exactOptional(),
  releasesEnabled: z.boolean(),
  metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  poolId: z.union([z.string().regex(/^[0-9a-zA-Z]{21}$/), z.null()]).exactOptional(),
  plan: z.strictObject({
    id: z.string(),
    created: z.string(),
    updated: z.string(),
    projectId: z.string(),
    locked: z.boolean().default(false),
    name: z.string(),
    piecesFilterType: z.enum(['NONE', 'ALLOWED']),
    pieces: z.array(z.string()),
  }),
  analytics: z.strictObject({
    totalUsers: z.number(),
    activeUsers: z.number(),
    totalFlows: z.number(),
    activeFlows: z.number(),
  }),
})

export type ProjectSchema = z.infer<typeof ProjectSchema>

export const FlowSchema = z.strictObject({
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
})

export type FlowSchema = z.infer<typeof FlowSchema>

export const FlowRunSchema = z.strictObject({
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
  flowVersion: z.strictObject({ displayName: z.string().exactOptional() }).exactOptional(),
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
  steps: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  failedStep: z.strictObject({ name: z.string(), displayName: z.string() }).exactOptional(),
  stepNameToTest: z.string().exactOptional(),
  archivedAt: z.union([z.string(), z.null()]).exactOptional(),
  stepsCount: z.number().exactOptional(),
})

export type FlowRunSchema = z.infer<typeof FlowRunSchema>

export const PieceSchema = z.strictObject({
  id: z.string().exactOptional(),
  name: z.string(),
  displayName: z.string(),
  logoUrl: z.string(),
  description: z.string(),
  authors: z.array(z.string()),
  platformId: z.string().exactOptional(),
  directoryPath: z.string().exactOptional(),
  auth: z
    .union([
      z.union([
        z.strictObject({
          displayName: z.string(),
          description: z.string().exactOptional(),
          username: z.strictObject({
            displayName: z.string(),
            description: z.string().exactOptional(),
          }),
          password: z.strictObject({
            displayName: z.string(),
            description: z.string().exactOptional(),
          }),
          type: z.literal('BASIC_AUTH'),
          required: z.boolean(),
          defaultValue: z.any().exactOptional(),
        }),
        z.strictObject({
          displayName: z.string(),
          description: z.string().exactOptional(),
          props: z.record(
            z.string(),
            z.union([
              z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
                type: z.literal('SHORT_TEXT'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
              z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
                type: z.literal('LONG_TEXT'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
              z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
                type: z.literal('NUMBER'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
              z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
                type: z.literal('CHECKBOX'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
              z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
                options: z.strictObject({
                  disabled: z.boolean().exactOptional(),
                  placeholder: z.string().exactOptional(),
                  options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                }),
                type: z.literal('STATIC_DROPDOWN'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
            ]),
          ),
          type: z.literal('CUSTOM_AUTH'),
          required: z.boolean(),
          defaultValue: z.any().exactOptional(),
        }),
        z.strictObject({
          displayName: z.string(),
          description: z.string().exactOptional(),
          props: z
            .record(
              z.string(),
              z.union([
                z.strictObject({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('SHORT_TEXT'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.strictObject({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('SECRET_TEXT'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.strictObject({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  options: z.strictObject({
                    disabled: z.boolean().exactOptional(),
                    placeholder: z.string().exactOptional(),
                    options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                  }),
                  type: z.literal('STATIC_DROPDOWN'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
              ]),
            )
            .exactOptional(),
          authUrl: z.string(),
          tokenUrl: z.string(),
          scope: z.array(z.string()),
          prompt: z
            .union([z.literal('none'), z.literal('consent'), z.literal('login'), z.literal('omit')])
            .exactOptional(),
          pkce: z.boolean().exactOptional(),
          pkceMethod: z.union([z.literal('plain'), z.literal('S256')]).exactOptional(),
          authorizationMethod: z.enum(['HEADER', 'BODY']).exactOptional(),
          grantType: z
            .union([
              z.enum(['authorization_code', 'client_credentials']),
              z.literal('both_client_credentials_and_authorization_code'),
            ])
            .exactOptional(),
          extra: z.record(z.string(), z.string()).exactOptional(),
          type: z.literal('OAUTH2'),
          required: z.boolean(),
          defaultValue: z.any().exactOptional(),
        }),
        z.strictObject({
          displayName: z.string(),
          description: z.string().exactOptional(),
          type: z.literal('SECRET_TEXT'),
          required: z.boolean(),
          defaultValue: z.any().exactOptional(),
        }),
      ]),
      z.array(
        z.union([
          z.strictObject({
            displayName: z.string(),
            description: z.string().exactOptional(),
            username: z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
            }),
            password: z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
            }),
            type: z.literal('BASIC_AUTH'),
            required: z.boolean(),
            defaultValue: z.any().exactOptional(),
          }),
          z.strictObject({
            displayName: z.string(),
            description: z.string().exactOptional(),
            props: z.record(
              z.string(),
              z.union([
                z.strictObject({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('SHORT_TEXT'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.strictObject({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('LONG_TEXT'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.strictObject({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('NUMBER'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.strictObject({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('CHECKBOX'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.strictObject({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  options: z.strictObject({
                    disabled: z.boolean().exactOptional(),
                    placeholder: z.string().exactOptional(),
                    options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                  }),
                  type: z.literal('STATIC_DROPDOWN'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
              ]),
            ),
            type: z.literal('CUSTOM_AUTH'),
            required: z.boolean(),
            defaultValue: z.any().exactOptional(),
          }),
          z.strictObject({
            displayName: z.string(),
            description: z.string().exactOptional(),
            props: z
              .record(
                z.string(),
                z.union([
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SECRET_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.strictObject({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              )
              .exactOptional(),
            authUrl: z.string(),
            tokenUrl: z.string(),
            scope: z.array(z.string()),
            prompt: z
              .union([
                z.literal('none'),
                z.literal('consent'),
                z.literal('login'),
                z.literal('omit'),
              ])
              .exactOptional(),
            pkce: z.boolean().exactOptional(),
            pkceMethod: z.union([z.literal('plain'), z.literal('S256')]).exactOptional(),
            authorizationMethod: z.enum(['HEADER', 'BODY']).exactOptional(),
            grantType: z
              .union([
                z.enum(['authorization_code', 'client_credentials']),
                z.literal('both_client_credentials_and_authorization_code'),
              ])
              .exactOptional(),
            extra: z.record(z.string(), z.string()).exactOptional(),
            type: z.literal('OAUTH2'),
            required: z.boolean(),
            defaultValue: z.any().exactOptional(),
          }),
          z.strictObject({
            displayName: z.string(),
            description: z.string().exactOptional(),
            type: z.literal('SECRET_TEXT'),
            required: z.boolean(),
            defaultValue: z.any().exactOptional(),
          }),
        ]),
      ),
    ])
    .exactOptional(),
  version: z.string(),
  categories: z
    .array(
      z.enum([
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
    )
    .exactOptional(),
  minimumSupportedRelease: z.string().exactOptional(),
  maximumSupportedRelease: z.string().exactOptional(),
  i18n: z.record(z.string(), z.record(z.string(), z.string())).exactOptional(),
  actions: z.record(
    z.string(),
    z.strictObject({
      name: z.string(),
      displayName: z.string(),
      description: z.string(),
      props: z.record(
        z.string(),
        z.union([
          z.union([
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('SHORT_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('LONG_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('MARKDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('CHECKBOX'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              options: z.strictObject({
                disabled: z.boolean().exactOptional(),
                placeholder: z.string().exactOptional(),
                options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
              }),
              type: z.literal('STATIC_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              options: z.strictObject({
                disabled: z.boolean().exactOptional(),
                placeholder: z.string().exactOptional(),
                options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
              }),
              type: z.literal('STATIC_MULTI_SELECT_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
              refreshers: z.array(z.string()),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('MULTI_SELECT_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
              refreshers: z.array(z.string()),
            }),
            z.strictObject({
              refreshers: z.array(z.string()),
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DYNAMIC'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('NUMBER'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              properties: z.record(
                z.string(),
                z.union([
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('LONG_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.strictObject({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('MULTI_SELECT_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                    refreshers: z.array(z.string()),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.strictObject({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('CHECKBOX'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('NUMBER'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('FILE'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('DATE_TIME'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              ),
              type: z.literal('ARRAY'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('OBJECT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('JSON'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DATE_TIME'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('FILE'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('COLOR'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
          ]),
          z.union([
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              username: z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
              }),
              password: z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
              }),
              type: z.literal('BASIC_AUTH'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              props: z.record(
                z.string(),
                z.union([
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('LONG_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('NUMBER'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('CHECKBOX'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.strictObject({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              ),
              type: z.literal('CUSTOM_AUTH'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              props: z
                .record(
                  z.string(),
                  z.union([
                    z.strictObject({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      type: z.literal('SHORT_TEXT'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                    z.strictObject({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      type: z.literal('SECRET_TEXT'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                    z.strictObject({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      options: z.strictObject({
                        disabled: z.boolean().exactOptional(),
                        placeholder: z.string().exactOptional(),
                        options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                      }),
                      type: z.literal('STATIC_DROPDOWN'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                  ]),
                )
                .exactOptional(),
              authUrl: z.string(),
              tokenUrl: z.string(),
              scope: z.array(z.string()),
              prompt: z
                .union([
                  z.literal('none'),
                  z.literal('consent'),
                  z.literal('login'),
                  z.literal('omit'),
                ])
                .exactOptional(),
              pkce: z.boolean().exactOptional(),
              pkceMethod: z.union([z.literal('plain'), z.literal('S256')]).exactOptional(),
              authorizationMethod: z.enum(['HEADER', 'BODY']).exactOptional(),
              grantType: z
                .union([
                  z.enum(['authorization_code', 'client_credentials']),
                  z.literal('both_client_credentials_and_authorization_code'),
                ])
                .exactOptional(),
              extra: z.record(z.string(), z.string()).exactOptional(),
              type: z.literal('OAUTH2'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('SECRET_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
          ]),
        ]),
      ),
      requireAuth: z.boolean(),
      errorHandlingOptions: z
        .strictObject({
          retryOnFailure: z.strictObject({
            defaultValue: z.boolean().exactOptional(),
            hide: z.boolean().exactOptional(),
          }),
          continueOnFailure: z.strictObject({
            defaultValue: z.boolean().exactOptional(),
            hide: z.boolean().exactOptional(),
          }),
        })
        .exactOptional(),
    }),
  ),
  triggers: z.record(
    z.string(),
    z.strictObject({
      name: z.string(),
      displayName: z.string(),
      description: z.string(),
      props: z.record(
        z.string(),
        z.union([
          z.union([
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('SHORT_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('LONG_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('MARKDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('CHECKBOX'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              options: z.strictObject({
                disabled: z.boolean().exactOptional(),
                placeholder: z.string().exactOptional(),
                options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
              }),
              type: z.literal('STATIC_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              options: z.strictObject({
                disabled: z.boolean().exactOptional(),
                placeholder: z.string().exactOptional(),
                options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
              }),
              type: z.literal('STATIC_MULTI_SELECT_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
              refreshers: z.array(z.string()),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('MULTI_SELECT_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
              refreshers: z.array(z.string()),
            }),
            z.strictObject({
              refreshers: z.array(z.string()),
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DYNAMIC'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('NUMBER'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              properties: z.record(
                z.string(),
                z.union([
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('LONG_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.strictObject({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('MULTI_SELECT_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                    refreshers: z.array(z.string()),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.strictObject({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('CHECKBOX'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('NUMBER'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('FILE'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('DATE_TIME'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              ),
              type: z.literal('ARRAY'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('OBJECT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('JSON'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DATE_TIME'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('FILE'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('COLOR'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
          ]),
          z.union([
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              username: z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
              }),
              password: z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
              }),
              type: z.literal('BASIC_AUTH'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              props: z.record(
                z.string(),
                z.union([
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('LONG_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('NUMBER'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('CHECKBOX'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.strictObject({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              ),
              type: z.literal('CUSTOM_AUTH'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              props: z
                .record(
                  z.string(),
                  z.union([
                    z.strictObject({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      type: z.literal('SHORT_TEXT'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                    z.strictObject({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      type: z.literal('SECRET_TEXT'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                    z.strictObject({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      options: z.strictObject({
                        disabled: z.boolean().exactOptional(),
                        placeholder: z.string().exactOptional(),
                        options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                      }),
                      type: z.literal('STATIC_DROPDOWN'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                  ]),
                )
                .exactOptional(),
              authUrl: z.string(),
              tokenUrl: z.string(),
              scope: z.array(z.string()),
              prompt: z
                .union([
                  z.literal('none'),
                  z.literal('consent'),
                  z.literal('login'),
                  z.literal('omit'),
                ])
                .exactOptional(),
              pkce: z.boolean().exactOptional(),
              pkceMethod: z.union([z.literal('plain'), z.literal('S256')]).exactOptional(),
              authorizationMethod: z.enum(['HEADER', 'BODY']).exactOptional(),
              grantType: z
                .union([
                  z.enum(['authorization_code', 'client_credentials']),
                  z.literal('both_client_credentials_and_authorization_code'),
                ])
                .exactOptional(),
              extra: z.record(z.string(), z.string()).exactOptional(),
              type: z.literal('OAUTH2'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('SECRET_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
          ]),
        ]),
      ),
      errorHandlingOptions: z
        .strictObject({
          retryOnFailure: z.strictObject({
            defaultValue: z.boolean().exactOptional(),
            hide: z.boolean().exactOptional(),
          }),
          continueOnFailure: z.strictObject({
            defaultValue: z.boolean().exactOptional(),
            hide: z.boolean().exactOptional(),
          }),
        })
        .exactOptional(),
      type: z.enum(['POLLING', 'WEBHOOK', 'APP_WEBHOOK', 'MANUAL']),
      sampleData: z.any(),
      handshakeConfiguration: z.any().exactOptional(),
      renewConfiguration: z
        .union([
          z.strictObject({ strategy: z.literal('CRON'), cronExpression: z.string() }),
          z.strictObject({ strategy: z.literal('NONE') }),
        ])
        .exactOptional(),
      testStrategy: z.enum(['SIMULATION', 'TEST_FUNCTION']),
    }),
  ),
})

export type PieceSchema = z.infer<typeof PieceSchema>

export const GitRepoSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  remoteUrl: z.string(),
  branch: z.string(),
  branchType: z.enum(['PRODUCTION', 'DEVELOPMENT']),
  projectId: z.string(),
  slug: z.string(),
})

export type GitRepoSchema = z.infer<typeof GitRepoSchema>

export const ProjectReleaseSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  projectId: z.string(),
  name: z.string(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  importedBy: z.union([z.string(), z.null()]).exactOptional(),
  fileId: z.string(),
  type: z.enum(['GIT', 'PROJECT', 'ROLLBACK']),
  importedByUser: UserSchema.exactOptional(),
})

export type ProjectReleaseSchema = z.infer<typeof ProjectReleaseSchema>

export const EmbeddingSchema = z.strictObject({
  allowedEmbedOrigins: z.array(z.url().max(300)).min(1).max(50),
})

export type EmbeddingSchema = z.infer<typeof EmbeddingSchema>

export const VariableInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  name: z.string(),
  projectId: z.string(),
  platformId: z.string(),
  ownerId: z.union([z.string(), z.null()]).exactOptional(),
  owner: z.union([UserInputSchema, z.null()]).exactOptional(),
  metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
})

export type VariableInputSchema = z.infer<typeof VariableInputSchema>

export const VariableSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  name: z.string(),
  projectId: z.string(),
  platformId: z.string(),
  ownerId: z.union([z.string(), z.null()]).exactOptional(),
  owner: z.union([UserSchema, z.null()]).exactOptional(),
  metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
})

export type VariableSchema = z.infer<typeof VariableSchema>

export const AuditLogRetentionUpdatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('audit.log.retention.updated'),
  data: z.object({
    previousRetentionDays: z.union([z.number(), z.null()]),
    retentionDays: z.union([z.number(), z.null()]),
    instanceLimitDays: z.union([z.number(), z.null()]),
  }),
})

export type AuditLogRetentionUpdatedInputSchema = z.infer<
  typeof AuditLogRetentionUpdatedInputSchema
>

export const AuditLogRetentionUpdatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('audit.log.retention.updated'),
  data: z.strictObject({
    previousRetentionDays: z.union([z.number(), z.null()]),
    retentionDays: z.union([z.number(), z.null()]),
    instanceLimitDays: z.union([z.number(), z.null()]),
  }),
})

export type AuditLogRetentionUpdatedSchema = z.infer<typeof AuditLogRetentionUpdatedSchema>

export const AuthenticationEmailEnabledInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.email.enabled'),
  data: z.object({}),
})

export type AuthenticationEmailEnabledInputSchema = z.infer<
  typeof AuthenticationEmailEnabledInputSchema
>

export const AuthenticationEmailEnabledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.email.enabled'),
  data: z.strictObject({}),
})

export type AuthenticationEmailEnabledSchema = z.infer<typeof AuthenticationEmailEnabledSchema>

export const AuthenticationEmailDisabledInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.email.disabled'),
  data: z.object({}),
})

export type AuthenticationEmailDisabledInputSchema = z.infer<
  typeof AuthenticationEmailDisabledInputSchema
>

export const AuthenticationEmailDisabledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.email.disabled'),
  data: z.strictObject({}),
})

export type AuthenticationEmailDisabledSchema = z.infer<typeof AuthenticationEmailDisabledSchema>

export const AuthenticationGoogleEnabledInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.google.enabled'),
  data: z.object({}),
})

export type AuthenticationGoogleEnabledInputSchema = z.infer<
  typeof AuthenticationGoogleEnabledInputSchema
>

export const AuthenticationGoogleEnabledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.google.enabled'),
  data: z.strictObject({}),
})

export type AuthenticationGoogleEnabledSchema = z.infer<typeof AuthenticationGoogleEnabledSchema>

export const AuthenticationGoogleDisabledInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.google.disabled'),
  data: z.object({}),
})

export type AuthenticationGoogleDisabledInputSchema = z.infer<
  typeof AuthenticationGoogleDisabledInputSchema
>

export const AuthenticationGoogleDisabledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.google.disabled'),
  data: z.strictObject({}),
})

export type AuthenticationGoogleDisabledSchema = z.infer<typeof AuthenticationGoogleDisabledSchema>

export const AuthenticationAllowedDomainAddedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.allowed.domain.added'),
  data: z.object({ domain: z.string() }),
})

export type AuthenticationAllowedDomainAddedInputSchema = z.infer<
  typeof AuthenticationAllowedDomainAddedInputSchema
>

export const AuthenticationAllowedDomainAddedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.allowed.domain.added'),
  data: z.strictObject({ domain: z.string() }),
})

export type AuthenticationAllowedDomainAddedSchema = z.infer<
  typeof AuthenticationAllowedDomainAddedSchema
>

export const AuthenticationAllowedDomainRemovedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.allowed.domain.removed'),
  data: z.object({ domain: z.string() }),
})

export type AuthenticationAllowedDomainRemovedInputSchema = z.infer<
  typeof AuthenticationAllowedDomainRemovedInputSchema
>

export const AuthenticationAllowedDomainRemovedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.allowed.domain.removed'),
  data: z.strictObject({ domain: z.string() }),
})

export type AuthenticationAllowedDomainRemovedSchema = z.infer<
  typeof AuthenticationAllowedDomainRemovedSchema
>

export const AuthenticationAllowedDomainEnforcementEnabledInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.allowed.domain.enforcement.enabled'),
  data: z.object({}),
})

export type AuthenticationAllowedDomainEnforcementEnabledInputSchema = z.infer<
  typeof AuthenticationAllowedDomainEnforcementEnabledInputSchema
>

export const AuthenticationAllowedDomainEnforcementEnabledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.allowed.domain.enforcement.enabled'),
  data: z.strictObject({}),
})

export type AuthenticationAllowedDomainEnforcementEnabledSchema = z.infer<
  typeof AuthenticationAllowedDomainEnforcementEnabledSchema
>

export const AuthenticationAllowedDomainEnforcementDisabledInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.allowed.domain.enforcement.disabled'),
  data: z.object({}),
})

export type AuthenticationAllowedDomainEnforcementDisabledInputSchema = z.infer<
  typeof AuthenticationAllowedDomainEnforcementDisabledInputSchema
>

export const AuthenticationAllowedDomainEnforcementDisabledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.allowed.domain.enforcement.disabled'),
  data: z.strictObject({}),
})

export type AuthenticationAllowedDomainEnforcementDisabledSchema = z.infer<
  typeof AuthenticationAllowedDomainEnforcementDisabledSchema
>

export const SsoDomainAddedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.added'),
  data: z.object({ domain: z.string() }),
})

export type SsoDomainAddedInputSchema = z.infer<typeof SsoDomainAddedInputSchema>

export const SsoDomainAddedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.added'),
  data: z.strictObject({ domain: z.string() }),
})

export type SsoDomainAddedSchema = z.infer<typeof SsoDomainAddedSchema>

export const SsoDomainVerifiedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.verified'),
  data: z.object({ domain: z.string() }),
})

export type SsoDomainVerifiedInputSchema = z.infer<typeof SsoDomainVerifiedInputSchema>

export const SsoDomainVerifiedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.verified'),
  data: z.strictObject({ domain: z.string() }),
})

export type SsoDomainVerifiedSchema = z.infer<typeof SsoDomainVerifiedSchema>

export const SsoDomainVerificationCancelledInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.verification.cancelled'),
  data: z.object({ domain: z.string() }),
})

export type SsoDomainVerificationCancelledInputSchema = z.infer<
  typeof SsoDomainVerificationCancelledInputSchema
>

export const SsoDomainVerificationCancelledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.verification.cancelled'),
  data: z.strictObject({ domain: z.string() }),
})

export type SsoDomainVerificationCancelledSchema = z.infer<
  typeof SsoDomainVerificationCancelledSchema
>

export const SsoDomainRemovedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.removed'),
  data: z.object({ domain: z.string() }),
})

export type SsoDomainRemovedInputSchema = z.infer<typeof SsoDomainRemovedInputSchema>

export const SsoDomainRemovedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.removed'),
  data: z.strictObject({ domain: z.string() }),
})

export type SsoDomainRemovedSchema = z.infer<typeof SsoDomainRemovedSchema>

export const SsoDomainExpiredInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.expired'),
  data: z.object({ domain: z.string() }),
})

export type SsoDomainExpiredInputSchema = z.infer<typeof SsoDomainExpiredInputSchema>

export const SsoDomainExpiredSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.expired'),
  data: z.strictObject({ domain: z.string() }),
})

export type SsoDomainExpiredSchema = z.infer<typeof SsoDomainExpiredSchema>

export const SsoSamlConnectedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.saml.connected'),
  data: z.object({}),
})

export type SsoSamlConnectedInputSchema = z.infer<typeof SsoSamlConnectedInputSchema>

export const SsoSamlConnectedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.saml.connected'),
  data: z.strictObject({}),
})

export type SsoSamlConnectedSchema = z.infer<typeof SsoSamlConnectedSchema>

export const SsoSamlReplacedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.saml.replaced'),
  data: z.object({}),
})

export type SsoSamlReplacedInputSchema = z.infer<typeof SsoSamlReplacedInputSchema>

export const SsoSamlReplacedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.saml.replaced'),
  data: z.strictObject({}),
})

export type SsoSamlReplacedSchema = z.infer<typeof SsoSamlReplacedSchema>

export const SsoSamlDisabledInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.saml.disabled'),
  data: z.object({}),
})

export type SsoSamlDisabledInputSchema = z.infer<typeof SsoSamlDisabledInputSchema>

export const SsoSamlDisabledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.saml.disabled'),
  data: z.strictObject({}),
})

export type SsoSamlDisabledSchema = z.infer<typeof SsoSamlDisabledSchema>

export const SsoSamlEnabledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.saml.enabled'),
  data: z.strictObject({}),
})

export type SsoSamlEnabledSchema = z.infer<typeof SsoSamlEnabledSchema>

export const SsoSamlRemovedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.saml.removed'),
  data: z.strictObject({}),
})

export type SsoSamlRemovedSchema = z.infer<typeof SsoSamlRemovedSchema>

export const AgentActionExecutedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.action.executed'),
  data: z.strictObject({
    source: z.enum(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
    conversation: z
      .strictObject({
        id: z.string(),
        source: z.enum(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
      })
      .exactOptional(),
    agent: z
      .strictObject({ id: z.string(), displayName: z.string().exactOptional() })
      .exactOptional(),
    flow: z.strictObject({ id: z.string(), runId: z.string() }).exactOptional(),
    action: z.xor([
      z.strictObject({
        kind: z.literal('PIECE'),
        pieceName: z.string(),
        pieceDisplayName: z.string(),
        actionName: z.string(),
        displayName: z.string(),
      }),
      z.strictObject({ kind: z.literal('FLOW'), flowId: z.string(), displayName: z.string() }),
    ]),
    outcome: z.enum(['SUCCEEDED', 'FAILED']).exactOptional(),
    connection: z
      .strictObject({ externalId: z.string(), label: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export type AgentActionExecutedSchema = z.infer<typeof AgentActionExecutedSchema>

export const FlowApprovalRequestedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.approval.requested'),
  data: z.object({
    approvalRequestId: z.string(),
    flowId: z.string(),
    flowVersionId: z.string(),
    flowDisplayName: z.string().exactOptional(),
    rejectionReason: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export type FlowApprovalRequestedInputSchema = z.infer<typeof FlowApprovalRequestedInputSchema>

export const FlowApprovalRequestedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.approval.requested'),
  data: z.strictObject({
    approvalRequestId: z.string(),
    flowId: z.string(),
    flowVersionId: z.string(),
    flowDisplayName: z.string().exactOptional(),
    rejectionReason: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export type FlowApprovalRequestedSchema = z.infer<typeof FlowApprovalRequestedSchema>

export const FlowApprovalGrantedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.approval.granted'),
  data: z.object({
    approvalRequestId: z.string(),
    flowId: z.string(),
    flowVersionId: z.string(),
    flowDisplayName: z.string().exactOptional(),
    rejectionReason: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export type FlowApprovalGrantedInputSchema = z.infer<typeof FlowApprovalGrantedInputSchema>

export const FlowApprovalGrantedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.approval.granted'),
  data: z.strictObject({
    approvalRequestId: z.string(),
    flowId: z.string(),
    flowVersionId: z.string(),
    flowDisplayName: z.string().exactOptional(),
    rejectionReason: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export type FlowApprovalGrantedSchema = z.infer<typeof FlowApprovalGrantedSchema>

export const FlowApprovalRejectedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.approval.rejected'),
  data: z.object({
    approvalRequestId: z.string(),
    flowId: z.string(),
    flowVersionId: z.string(),
    flowDisplayName: z.string().exactOptional(),
    rejectionReason: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export type FlowApprovalRejectedInputSchema = z.infer<typeof FlowApprovalRejectedInputSchema>

export const FlowApprovalRejectedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.approval.rejected'),
  data: z.strictObject({
    approvalRequestId: z.string(),
    flowId: z.string(),
    flowVersionId: z.string(),
    flowDisplayName: z.string().exactOptional(),
    rejectionReason: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export type FlowApprovalRejectedSchema = z.infer<typeof FlowApprovalRejectedSchema>

export const FlowApprovalWithdrawnInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.approval.withdrawn'),
  data: z.object({
    approvalRequestId: z.string(),
    flowId: z.string(),
    flowVersionId: z.string(),
    flowDisplayName: z.string().exactOptional(),
    rejectionReason: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export type FlowApprovalWithdrawnInputSchema = z.infer<typeof FlowApprovalWithdrawnInputSchema>

export const FlowApprovalWithdrawnSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.approval.withdrawn'),
  data: z.strictObject({
    approvalRequestId: z.string(),
    flowId: z.string(),
    flowVersionId: z.string(),
    flowDisplayName: z.string().exactOptional(),
    rejectionReason: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export type FlowApprovalWithdrawnSchema = z.infer<typeof FlowApprovalWithdrawnSchema>

export const FlowPiecesUpgradedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.pieces.upgraded'),
  data: z.object({
    flowId: z.string(),
    flowVersionId: z.string(),
    steps: z.array(
      z.object({
        stepName: z.string(),
        actionOrTriggerName: z.string(),
        decision: z.enum(['UPGRADED', 'KEPT']),
        prevVersion: z.string(),
        newVersion: z.union([z.string(), z.null()]).exactOptional(),
      }),
    ),
  }),
})

export type FlowPiecesUpgradedInputSchema = z.infer<typeof FlowPiecesUpgradedInputSchema>

export const FlowPiecesUpgradedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.pieces.upgraded'),
  data: z.strictObject({
    flowId: z.string(),
    flowVersionId: z.string(),
    steps: z.array(
      z.strictObject({
        stepName: z.string(),
        actionOrTriggerName: z.string(),
        decision: z.enum(['UPGRADED', 'KEPT']),
        prevVersion: z.string(),
        newVersion: z.union([z.string(), z.null()]).exactOptional(),
      }),
    ),
  }),
})

export type FlowPiecesUpgradedSchema = z.infer<typeof FlowPiecesUpgradedSchema>

export const FlowPiecesRevertedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.pieces.reverted'),
  data: z.object({
    flowId: z.string(),
    flowVersionId: z.string(),
    steps: z.array(
      z.object({
        stepName: z.string(),
        actionOrTriggerName: z.string(),
        prevVersion: z.string(),
        newVersion: z.string(),
      }),
    ),
  }),
})

export type FlowPiecesRevertedInputSchema = z.infer<typeof FlowPiecesRevertedInputSchema>

export const FlowPiecesRevertedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.pieces.reverted'),
  data: z.strictObject({
    flowId: z.string(),
    flowVersionId: z.string(),
    steps: z.array(
      z.strictObject({
        stepName: z.string(),
        actionOrTriggerName: z.string(),
        prevVersion: z.string(),
        newVersion: z.string(),
      }),
    ),
  }),
})

export type FlowPiecesRevertedSchema = z.infer<typeof FlowPiecesRevertedSchema>

export const FlowRunResumedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.run.resumed'),
  data: z.object({
    flowRun: z.object({
      id: z.string(),
      startTime: z.union([z.string(), z.null()]).exactOptional(),
      finishTime: z.union([z.string(), z.null()]).exactOptional(),
      duration: z.number().exactOptional(),
      triggeredBy: z.string().exactOptional(),
      environment: z.string(),
      flowId: z.string(),
      flowVersionId: z.string(),
      stepNameToTest: z.union([z.string(), z.null()]).exactOptional(),
      flowDisplayName: z.string().exactOptional(),
      status: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type FlowRunResumedInputSchema = z.infer<typeof FlowRunResumedInputSchema>

export const FlowRunResumedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.run.resumed'),
  data: z.strictObject({
    flowRun: z.strictObject({
      id: z.string(),
      startTime: z.union([z.string(), z.null()]).exactOptional(),
      finishTime: z.union([z.string(), z.null()]).exactOptional(),
      duration: z.number().exactOptional(),
      triggeredBy: z.string().exactOptional(),
      environment: z.string(),
      flowId: z.string(),
      flowVersionId: z.string(),
      stepNameToTest: z.union([z.string(), z.null()]).exactOptional(),
      flowDisplayName: z.string().exactOptional(),
      status: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type FlowRunResumedSchema = z.infer<typeof FlowRunResumedSchema>

export const AgentCreatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.created'),
  data: z.object({
    agent: z.object({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentCreatedInputSchema = z.infer<typeof AgentCreatedInputSchema>

export const AgentCreatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.created'),
  data: z.strictObject({
    agent: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentCreatedSchema = z.infer<typeof AgentCreatedSchema>

export const AgentUpdatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.updated'),
  data: z.object({
    agent: z.object({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentUpdatedInputSchema = z.infer<typeof AgentUpdatedInputSchema>

export const AgentUpdatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.updated'),
  data: z.strictObject({
    agent: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentUpdatedSchema = z.infer<typeof AgentUpdatedSchema>

export const AgentDeletedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.deleted'),
  data: z.object({
    agent: z.object({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentDeletedInputSchema = z.infer<typeof AgentDeletedInputSchema>

export const AgentDeletedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.deleted'),
  data: z.strictObject({
    agent: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentDeletedSchema = z.infer<typeof AgentDeletedSchema>

export const AgentPublishedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.published'),
  data: z.object({
    agent: z.object({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentPublishedInputSchema = z.infer<typeof AgentPublishedInputSchema>

export const AgentPublishedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.published'),
  data: z.strictObject({
    agent: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentPublishedSchema = z.infer<typeof AgentPublishedSchema>

export const AgentUnpublishedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.unpublished'),
  data: z.object({
    agent: z.object({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentUnpublishedInputSchema = z.infer<typeof AgentUnpublishedInputSchema>

export const AgentUnpublishedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.unpublished'),
  data: z.strictObject({
    agent: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentUnpublishedSchema = z.infer<typeof AgentUnpublishedSchema>

export const VariableUpsertedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('variable.upserted'),
  data: z.object({
    variable: z.object({
      id: z.string(),
      name: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type VariableUpsertedInputSchema = z.infer<typeof VariableUpsertedInputSchema>

export const VariableUpsertedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('variable.upserted'),
  data: z.strictObject({
    variable: z.strictObject({
      id: z.string(),
      name: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type VariableUpsertedSchema = z.infer<typeof VariableUpsertedSchema>

export const VariableDeletedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('variable.deleted'),
  data: z.object({
    variable: z.object({
      id: z.string(),
      name: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type VariableDeletedInputSchema = z.infer<typeof VariableDeletedInputSchema>

export const VariableDeletedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('variable.deleted'),
  data: z.strictObject({
    variable: z.strictObject({
      id: z.string(),
      name: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type VariableDeletedSchema = z.infer<typeof VariableDeletedSchema>

export const VariableValueRevealedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('variable.value.revealed'),
  data: z.object({
    variable: z.object({
      id: z.string(),
      name: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type VariableValueRevealedInputSchema = z.infer<typeof VariableValueRevealedInputSchema>

export const VariableValueRevealedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('variable.value.revealed'),
  data: z.strictObject({
    variable: z.strictObject({
      id: z.string(),
      name: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type VariableValueRevealedSchema = z.infer<typeof VariableValueRevealedSchema>

export const ProjectRoleUpdatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('project.role.updated'),
  data: z.object({
    projectRole: z.object({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      name: z.string(),
      permissions: z.array(z.string()),
      platformId: z.union([z.string(), z.null()]).exactOptional(),
    }),
  }),
})

export type ProjectRoleUpdatedInputSchema = z.infer<typeof ProjectRoleUpdatedInputSchema>

export const ProjectRoleUpdatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('project.role.updated'),
  data: z.strictObject({
    projectRole: z.strictObject({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      name: z.string(),
      permissions: z.array(z.string()),
      platformId: z.union([z.string(), z.null()]).exactOptional(),
    }),
  }),
})

export type ProjectRoleUpdatedSchema = z.infer<typeof ProjectRoleUpdatedSchema>

export const ProjectRoleDeletedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('project.role.deleted'),
  data: z.object({
    projectRole: z.object({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      name: z.string(),
      permissions: z.array(z.string()),
      platformId: z.union([z.string(), z.null()]).exactOptional(),
    }),
  }),
})

export type ProjectRoleDeletedInputSchema = z.infer<typeof ProjectRoleDeletedInputSchema>

export const ProjectRoleDeletedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('project.role.deleted'),
  data: z.strictObject({
    projectRole: z.strictObject({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      name: z.string(),
      permissions: z.array(z.string()),
      platformId: z.union([z.string(), z.null()]).exactOptional(),
    }),
  }),
})

export type ProjectRoleDeletedSchema = z.infer<typeof ProjectRoleDeletedSchema>

export const ProjectReplacedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('project.replaced'),
  data: z.object({
    sourceActivepiecesVersion: z.string(),
    applied: z.object({
      flowsCreated: z.number(),
      flowsUpdated: z.number(),
      flowsDeleted: z.number(),
      flowsUnchanged: z.number(),
      tablesCreated: z.number(),
      tablesUpdated: z.number(),
      tablesDeleted: z.number(),
      tablesUnchanged: z.number(),
      foldersCreated: z.number(),
      foldersUpdated: z.number(),
      foldersDeleted: z.number(),
      foldersUnchanged: z.number(),
      connectionsCreated: z.number(),
      connectionsUpdated: z.number(),
      connectionsUnchanged: z.number(),
    }),
    failedCount: z.number(),
    outcome: z.enum(['SUCCESS', 'PARTIAL_FAILURE']),
    durationMs: z.number(),
  }),
})

export type ProjectReplacedInputSchema = z.infer<typeof ProjectReplacedInputSchema>

export const ProjectReplacedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('project.replaced'),
  data: z.strictObject({
    sourceActivepiecesVersion: z.string(),
    applied: z.strictObject({
      flowsCreated: z.number(),
      flowsUpdated: z.number(),
      flowsDeleted: z.number(),
      flowsUnchanged: z.number(),
      tablesCreated: z.number(),
      tablesUpdated: z.number(),
      tablesDeleted: z.number(),
      tablesUnchanged: z.number(),
      foldersCreated: z.number(),
      foldersUpdated: z.number(),
      foldersDeleted: z.number(),
      foldersUnchanged: z.number(),
      connectionsCreated: z.number(),
      connectionsUpdated: z.number(),
      connectionsUnchanged: z.number(),
    }),
    failedCount: z.number(),
    outcome: z.enum(['SUCCESS', 'PARTIAL_FAILURE']),
    durationMs: z.number(),
  }),
})

export type ProjectReplacedSchema = z.infer<typeof ProjectReplacedSchema>
