import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspaces: t.procedure
    .output(
      z.object({
        workspaces: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['4e6d34c2-cfdb-4b33-8868-12a875bebda3'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['My Workspace'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['personal'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaces: t.procedure
    .input(
      z.object({
        workspace: z
          .object({
            collections: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Straw hats'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            description: z
              .string()
              .meta({ examples: ['Some description'] })
              .exactOptional(),
            environments: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['env'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            mocks: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            monitors: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New Workspace'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['personal'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        workspace: z
          .object({
            id: z
              .string()
              .meta({ examples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New Workspace'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceId: t.procedure
    .input(z.object({ workspace_id: z.string() }))
    .output(
      z.object({
        workspace: z
          .object({
            collections: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['7c31b469-bd43-4411-9283-6d397855ee0e'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Mock demo - collection'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['1234-7c31b469-bd43-4411-9283-6d397855ee0e'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            description: z
              .string()
              .meta({ examples: ['Demos.'] })
              .exactOptional(),
            environments: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['423fd955-a9c8-47cd-9ab0-09a6a575c4be'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Mock demo - CNX'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['1234-423fd955-a9c8-47cd-9ab0-09a6a575c4be'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['f8801e9e-03a4-4c7b-b31e-5db5cd771696'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Demo workspace'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['personal'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceId: t.procedure
    .input(
      z.object({
        workspace_id: z.string(),
        workspace: z
          .object({
            collections: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Straw hats'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            description: z
              .string()
              .meta({ examples: ['Some description'] })
              .exactOptional(),
            environments: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['env'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            mocks: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            monitors: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New Workspace updated'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        workspace: z
          .object({
            id: z
              .string()
              .meta({ examples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New Workspace'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceId: t.procedure
    .input(z.object({ workspace_id: z.string() }))
    .output(
      z.object({
        workspace: z
          .object({
            id: z
              .string()
              .meta({ examples: ['{{workspace_id}}'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
