import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspaces: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaces: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['4e6d34c2-cfdb-4b33-8868-12a875bebda3'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['My Workspace'] }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['personal'] }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(
            Schema.Struct({
              collections: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Straw hats'] }),
                    ),
                    uid: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'],
                      }),
                    ),
                  }),
                ),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Some description'] }),
              ),
              environments: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['env'] }),
                    ),
                    uid: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'],
                      }),
                    ),
                  }),
                ),
              ),
              mocks: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'],
                      }),
                    ),
                  }),
                ),
              ),
              monitors: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'],
                      }),
                    ),
                  }),
                ),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['New Workspace'] }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['personal'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['New Workspace'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(
            Schema.Struct({
              collections: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['7c31b469-bd43-4411-9283-6d397855ee0e'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Mock demo - collection'] }),
                    ),
                    uid: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['1234-7c31b469-bd43-4411-9283-6d397855ee0e'],
                      }),
                    ),
                  }),
                ),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Demos.'] }),
              ),
              environments: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['423fd955-a9c8-47cd-9ab0-09a6a575c4be'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Mock demo - CNX'] }),
                    ),
                    uid: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['1234-423fd955-a9c8-47cd-9ab0-09a6a575c4be'],
                      }),
                    ),
                  }),
                ),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['f8801e9e-03a4-4c7b-b31e-5db5cd771696'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Demo workspace'] }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['personal'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.String,
          workspace: Schema.optionalKey(
            Schema.Struct({
              collections: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Straw hats'] }),
                    ),
                    uid: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'],
                      }),
                    ),
                  }),
                ),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Some description'] }),
              ),
              environments: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['env'] }),
                    ),
                    uid: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'],
                      }),
                    ),
                  }),
                ),
              ),
              mocks: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'],
                      }),
                    ),
                  }),
                ),
              ),
              monitors: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'],
                      }),
                    ),
                  }),
                ),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['New Workspace updated'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['New Workspace'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['{{workspace_id}}'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
