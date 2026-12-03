import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const importRouter = t.router({
  postImportExported: t.procedure
    .output(
      z.object({
        collections: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Swagger Petstore'] })
                .exactOptional(),
              uid: z
                .string()
                .meta({ examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportOpenapi: t.procedure
    .input(
      z.object({
        input: z
          .object({
            info: z
              .object({
                license: z
                  .object({
                    name: z
                      .string()
                      .meta({ examples: ['MIT'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                title: z
                  .string()
                  .meta({ examples: ['Swagger Petstore'] })
                  .exactOptional(),
                version: z
                  .string()
                  .meta({ examples: ['1.0.0'] })
                  .exactOptional(),
              })
              .exactOptional(),
            openapi: z
              .string()
              .meta({ examples: ['3.0.0'] })
              .exactOptional(),
            paths: z
              .object({
                '/pets': z
                  .object({
                    get: z
                      .object({
                        operationId: z
                          .string()
                          .meta({ examples: ['listPets'] })
                          .exactOptional(),
                        parameters: z
                          .array(
                            z.object({
                              description: z
                                .string()
                                .meta({ examples: ['limit'] })
                                .exactOptional(),
                              in: z
                                .string()
                                .meta({ examples: ['query'] })
                                .exactOptional(),
                              name: z
                                .string()
                                .meta({ examples: ['limit'] })
                                .exactOptional(),
                              required: z
                                .boolean()
                                .meta({ examples: [false] })
                                .exactOptional(),
                              schema: z
                                .object({
                                  format: z
                                    .string()
                                    .meta({ examples: ['int32'] })
                                    .exactOptional(),
                                  type: z
                                    .string()
                                    .meta({ examples: ['integer'] })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        responses: z
                          .object({
                            default: z
                              .object({
                                content: z
                                  .object({
                                    'application/json': z
                                      .object({
                                        schema: z
                                          .object({
                                            properties: z
                                              .object({
                                                code: z
                                                  .object({
                                                    format: z
                                                      .string()
                                                      .meta({ examples: ['int32'] })
                                                      .exactOptional(),
                                                    type: z
                                                      .string()
                                                      .meta({ examples: ['integer'] })
                                                      .exactOptional(),
                                                  })
                                                  .exactOptional(),
                                                message: z
                                                  .object({
                                                    type: z
                                                      .string()
                                                      .meta({ examples: ['string'] })
                                                      .exactOptional(),
                                                  })
                                                  .exactOptional(),
                                              })
                                              .exactOptional(),
                                            required: z
                                              .array(z.string().meta({ examples: ['code'] }))
                                              .exactOptional(),
                                          })
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                description: z
                                  .string()
                                  .meta({ examples: ['unexpected error'] })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        summary: z
                          .string()
                          .meta({ examples: ['List all pets'] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            servers: z
              .array(
                z.object({
                  url: z
                    .string()
                    .meta({ examples: ['http://petstore.swagger.io/v1'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['json'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        collections: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Swagger Petstore'] })
                .exactOptional(),
              uid: z
                .string()
                .meta({ examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
