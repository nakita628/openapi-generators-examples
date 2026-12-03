import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const importRouter = t.router({
  postImportExported: t.procedure
    .output(
      v.partial(
        v.object({
          collections: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['Swagger Petstore'] })),
                uid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'] }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportOpenapi: t.procedure
    .input(
      v.partial(
        v.object({
          input: v.partial(
            v.object({
              info: v.partial(
                v.object({
                  license: v.partial(
                    v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['MIT'] })) }),
                  ),
                  title: v.pipe(v.string(), v.metadata({ examples: ['Swagger Petstore'] })),
                  version: v.pipe(v.string(), v.metadata({ examples: ['1.0.0'] })),
                }),
              ),
              openapi: v.pipe(v.string(), v.metadata({ examples: ['3.0.0'] })),
              paths: v.partial(
                v.object({
                  '/pets': v.partial(
                    v.object({
                      get: v.partial(
                        v.object({
                          operationId: v.pipe(v.string(), v.metadata({ examples: ['listPets'] })),
                          parameters: v.array(
                            v.partial(
                              v.object({
                                description: v.pipe(
                                  v.string(),
                                  v.metadata({ examples: ['limit'] }),
                                ),
                                in: v.pipe(v.string(), v.metadata({ examples: ['query'] })),
                                name: v.pipe(v.string(), v.metadata({ examples: ['limit'] })),
                                required: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                                schema: v.partial(
                                  v.object({
                                    format: v.pipe(v.string(), v.metadata({ examples: ['int32'] })),
                                    type: v.pipe(v.string(), v.metadata({ examples: ['integer'] })),
                                  }),
                                ),
                              }),
                            ),
                          ),
                          responses: v.partial(
                            v.object({
                              default: v.partial(
                                v.object({
                                  content: v.partial(
                                    v.object({
                                      'application/json': v.partial(
                                        v.object({
                                          schema: v.partial(
                                            v.object({
                                              properties: v.partial(
                                                v.object({
                                                  code: v.partial(
                                                    v.object({
                                                      format: v.pipe(
                                                        v.string(),
                                                        v.metadata({ examples: ['int32'] }),
                                                      ),
                                                      type: v.pipe(
                                                        v.string(),
                                                        v.metadata({ examples: ['integer'] }),
                                                      ),
                                                    }),
                                                  ),
                                                  message: v.partial(
                                                    v.object({
                                                      type: v.pipe(
                                                        v.string(),
                                                        v.metadata({ examples: ['string'] }),
                                                      ),
                                                    }),
                                                  ),
                                                }),
                                              ),
                                              required: v.array(
                                                v.pipe(
                                                  v.string(),
                                                  v.metadata({ examples: ['code'] }),
                                                ),
                                              ),
                                            }),
                                          ),
                                        }),
                                      ),
                                    }),
                                  ),
                                  description: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['unexpected error'] }),
                                  ),
                                }),
                              ),
                            }),
                          ),
                          summary: v.pipe(v.string(), v.metadata({ examples: ['List all pets'] })),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              servers: v.array(
                v.partial(
                  v.object({
                    url: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['http://petstore.swagger.io/v1'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          type: v.pipe(v.string(), v.metadata({ examples: ['json'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          collections: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['Swagger Petstore'] })),
                uid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'] }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
