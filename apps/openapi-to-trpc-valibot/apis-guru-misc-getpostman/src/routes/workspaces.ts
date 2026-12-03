import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspaces: t.procedure
    .output(
      v.partial(
        v.object({
          workspaces: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['4e6d34c2-cfdb-4b33-8868-12a875bebda3'] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['My Workspace'] })),
                type: v.pipe(v.string(), v.metadata({ examples: ['personal'] })),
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
      v.partial(
        v.object({
          workspace: v.partial(
            v.object({
              collections: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Straw hats'] })),
                    uid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                    ),
                  }),
                ),
              ),
              description: v.pipe(v.string(), v.metadata({ examples: ['Some description'] })),
              environments: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['env'] })),
                    uid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                    ),
                  }),
                ),
              ),
              mocks: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] }),
                    ),
                  }),
                ),
              ),
              monitors: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] }),
                    ),
                  }),
                ),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['New Workspace'] })),
              type: v.pipe(v.string(), v.metadata({ examples: ['personal'] })),
            }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          workspace: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['New Workspace'] })),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceId: t.procedure
    .input(v.object({ workspace_id: v.string() }))
    .output(
      v.partial(
        v.object({
          workspace: v.partial(
            v.object({
              collections: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['7c31b469-bd43-4411-9283-6d397855ee0e'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Mock demo - collection'] })),
                    uid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['1234-7c31b469-bd43-4411-9283-6d397855ee0e'] }),
                    ),
                  }),
                ),
              ),
              description: v.pipe(v.string(), v.metadata({ examples: ['Demos.'] })),
              environments: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['423fd955-a9c8-47cd-9ab0-09a6a575c4be'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Mock demo - CNX'] })),
                    uid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['1234-423fd955-a9c8-47cd-9ab0-09a6a575c4be'] }),
                    ),
                  }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['f8801e9e-03a4-4c7b-b31e-5db5cd771696'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['Demo workspace'] })),
              type: v.pipe(v.string(), v.metadata({ examples: ['personal'] })),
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
      v.object({
        workspace_id: v.string(),
        workspace: v.optional(
          v.partial(
            v.object({
              collections: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Straw hats'] })),
                    uid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                    ),
                  }),
                ),
              ),
              description: v.pipe(v.string(), v.metadata({ examples: ['Some description'] })),
              environments: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['env'] })),
                    uid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                    ),
                  }),
                ),
              ),
              mocks: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] }),
                    ),
                  }),
                ),
              ),
              monitors: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] }),
                    ),
                  }),
                ),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['New Workspace updated'] })),
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          workspace: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['New Workspace'] })),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceId: t.procedure
    .input(v.object({ workspace_id: v.string() }))
    .output(
      v.partial(
        v.object({
          workspace: v.partial(
            v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{{workspace_id}}'] })) }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
