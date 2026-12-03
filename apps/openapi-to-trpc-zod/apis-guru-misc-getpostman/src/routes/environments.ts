import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const environmentsRouter = t.router({
  getEnvironments: t.procedure
    .output(
      z.object({
        environments: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['357668d2-84f1-2264-438b-113095359f80'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Postman Cloud API'] })
                .exactOptional(),
              owner: z
                .string()
                .meta({ examples: ['631643'] })
                .exactOptional(),
              uid: z
                .string()
                .meta({ examples: ['631643-357668d2-84f1-2264-438b-113095359f80'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvironments: t.procedure
    .input(
      z.object({
        environment: z
          .object({
            name: z
              .string()
              .meta({ examples: ['Sample Environment Name (required)'] })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  key: z
                    .string()
                    .meta({ examples: ['variable_name_1'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ examples: ['The value of the variable'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        environment: z
          .object({
            id: z
              .string()
              .meta({ examples: ['f158266e-306b-4702-a2b9-e4ede7878b7a'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Sample Environment Name (required)'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['5665-f158266e-306b-4702-a2b9-e4ede7878b7a'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentsEnvironmentUid: t.procedure
    .input(z.object({ environment_uid: z.string() }))
    .output(
      z.object({
        environment: z
          .object({
            id: z
              .string()
              .meta({ examples: ['84a119b6-f4b1-9120-5f11-a73b17818d70'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Postman Cloud API.template'] })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  enabled: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  hovered: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  key: z
                    .string()
                    .meta({ examples: ['postman_api_key'] })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ examples: ['text'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnvironmentsEnvironmentUid: t.procedure
    .input(
      z.object({
        environment_uid: z.string(),
        environment: z
          .object({
            name: z
              .string()
              .meta({ examples: ['New Name'] })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  key: z
                    .string()
                    .meta({ examples: ['name'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ examples: ['Bruce Wayne'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        environment: z
          .object({
            id: z
              .string()
              .meta({ examples: ['357668d2-84f1-2264-438b-113095359f80'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New Name'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['631643-357668d2-84f1-2264-438b-113095359f80'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvironmentsEnvironmentUid: t.procedure
    .input(z.object({ environment_uid: z.string() }))
    .output(
      z.object({
        environment: z
          .object({
            id: z
              .string()
              .meta({ examples: ['4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['5852-4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
