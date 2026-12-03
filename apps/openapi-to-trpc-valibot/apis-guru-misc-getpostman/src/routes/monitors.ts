import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const monitorsRouter = t.router({
  getMonitors: t.procedure
    .output(
      v.partial(
        v.object({
          monitors: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['1e6b6c77-2031-42d0-9948-76d7251b2dd1'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['Batman & Sherlock Holmes Monitor'] }),
                ),
                owner: v.pipe(v.string(), v.metadata({ examples: ['5852'] })),
                uid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['5852-1e6b6c77-2031-42d0-9948-76d7251b2dd1'] }),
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
  postMonitors: t.procedure
    .input(
      v.partial(
        v.object({
          monitor: v.partial(
            v.object({
              collection: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] }),
              ),
              environment: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-8a4c21ea-2a36-40d1-a82d-d717fac9d6ef'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['This is a Monitor Name'] })),
              schedule: v.partial(
                v.object({
                  cron: v.pipe(v.string(), v.metadata({ examples: ['0 0 * * *'] })),
                  timezone: v.pipe(v.string(), v.metadata({ examples: ['Asia/Kolkata'] })),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          monitor: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['1e6b6dfd-7ba4-4590-9ee1-5948102d7797'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['Monitor Name'] })),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-1e6b6dfd-7ba4-4590-9ee1-5948102d7797'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorsMonitorUid: t.procedure
    .input(v.object({ monitor_uid: v.string() }))
    .output(
      v.partial(
        v.object({
          monitor: v.partial(
            v.object({
              collectionUid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] }),
              ),
              distribution: v.array(v.any()),
              environmentUid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5851-8d05dd85-222c-1452-553b-e76a531b71ed'] }),
              ),
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'] }),
              ),
              lastRun: v.partial(
                v.object({
                  finishedAt: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2020-03-25T15:45:31.340Z'] }),
                  ),
                  startedAt: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2020-03-25T15:45:29.218Z'] }),
                  ),
                  stats: v.partial(
                    v.object({
                      assertions: v.partial(
                        v.object({
                          failed: v.pipe(v.number(), v.metadata({ examples: [1] })),
                          total: v.pipe(v.number(), v.metadata({ examples: [8] })),
                        }),
                      ),
                      requests: v.partial(
                        v.object({ total: v.pipe(v.number(), v.metadata({ examples: [4] })) }),
                      ),
                    }),
                  ),
                  status: v.pipe(v.string(), v.metadata({ examples: ['failed'] })),
                }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['Postman Echo Monitor'] })),
              notifications: v.partial(
                v.object({
                  onError: v.array(
                    v.partial(
                      v.object({
                        email: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['john.appleseed@example.com'] }),
                        ),
                      }),
                    ),
                  ),
                  onFailure: v.array(
                    v.partial(
                      v.object({
                        email: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['john.appleseed@example.com'] }),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
              options: v.partial(
                v.object({
                  followRedirects: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                  requestDelay: v.pipe(v.number(), v.metadata({ examples: [0] })),
                  requestTimeout: v.pipe(v.number(), v.metadata({ examples: [3000] })),
                  strictSSL: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                }),
              ),
              owner: v.pipe(v.string(), v.metadata({ examples: ['5852'] })),
              schedule: v.partial(
                v.object({
                  cron: v.pipe(v.string(), v.metadata({ examples: ['0 0 * * * *'] })),
                  nextRun: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2016-11-30T09:30:00.000Z'] }),
                  ),
                  timezone: v.pipe(v.string(), v.metadata({ examples: ['Asia/Calcutta'] })),
                }),
              ),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMonitorsMonitorUid: t.procedure
    .input(
      v.object({
        monitor_uid: v.string(),
        monitor: v.optional(
          v.partial(
            v.object({
              name: v.pipe(v.string(), v.metadata({ examples: ['Updated Monitor Name'] })),
              schedule: v.partial(
                v.object({
                  cron: v.pipe(v.string(), v.metadata({ examples: ['*/5 * * * *'] })),
                  timezone: v.pipe(v.string(), v.metadata({ examples: ['America/Chicago'] })),
                }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          monitor: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['1e6b6e2a-c2ad-4090-b750-0df4e6624352'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['Updated Monitor Name'] })),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-1e6b6e2a-c2ad-4090-b750-0df4e6624352'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMonitorsMonitorUid: t.procedure
    .input(v.object({ monitor_uid: v.string() }))
    .output(
      v.partial(
        v.object({
          monitor: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'] }),
              ),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitorsMonitorUidRun: t.procedure
    .input(v.object({ monitor_uid: v.string() }))
    .output(
      v.partial(
        v.object({
          run: v.partial(
            v.object({
              executions: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
                    item: v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['b5e8d7dd-909c-4ba7-aef4-8609bc50b586'] }),
                        ),
                        name: v.pipe(v.string(), v.metadata({ examples: ['Sample POST Request'] })),
                      }),
                    ),
                    request: v.partial(
                      v.object({
                        body: v.partial(
                          v.object({
                            contentLength: v.pipe(v.number(), v.metadata({ examples: [18] })),
                            mode: v.pipe(v.string(), v.metadata({ examples: ['raw'] })),
                          }),
                        ),
                        headers: v.partial(
                          v.object({
                            accept: v.pipe(v.string(), v.metadata({ examples: ['*/*'] })),
                            'accept-encoding': v.pipe(
                              v.string(),
                              v.metadata({ examples: ['gzip, deflate'] }),
                            ),
                            'content-length': v.pipe(v.number(), v.metadata({ examples: [18] })),
                            'content-type': v.pipe(
                              v.string(),
                              v.metadata({ examples: ['application/json'] }),
                            ),
                          }),
                        ),
                        method: v.pipe(v.string(), v.metadata({ examples: ['POST'] })),
                        timestamp: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['2016-12-04T14:30:26.025Z'] }),
                        ),
                        url: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['echo.getpostman.com/post'] }),
                        ),
                      }),
                    ),
                    response: v.partial(
                      v.object({
                        body: v.partial(
                          v.object({
                            contentLength: v.pipe(v.number(), v.metadata({ examples: [298] })),
                          }),
                        ),
                        code: v.pipe(v.number(), v.metadata({ examples: [200] })),
                        headers: v.partial(
                          v.object({
                            connection: v.pipe(
                              v.string(),
                              v.metadata({ examples: ['keep-alive'] }),
                            ),
                            'content-encoding': v.pipe(
                              v.string(),
                              v.metadata({ examples: ['gzip'] }),
                            ),
                            'content-type': v.pipe(
                              v.string(),
                              v.metadata({ examples: ['application/json'] }),
                            ),
                            date: v.pipe(
                              v.string(),
                              v.metadata({ examples: ['Sun, 04 Dec 2016 14:30:26 GMT'] }),
                            ),
                            'transfer-encoding': v.pipe(
                              v.string(),
                              v.metadata({ examples: ['chunked'] }),
                            ),
                          }),
                        ),
                        responseSize: v.pipe(v.number(), v.metadata({ examples: [298] })),
                        responseTime: v.pipe(v.number(), v.metadata({ examples: [26] })),
                      }),
                    ),
                  }),
                ),
              ),
              failures: v.array(
                v.partial(
                  v.object({
                    assertion: v.partial(
                      v.object({
                        'Status code is 400': v.pipe(
                          v.boolean(),
                          v.metadata({ examples: [false] }),
                        ),
                      }),
                    ),
                    executionId: v.pipe(v.number(), v.metadata({ examples: [2] })),
                    message: v.pipe(
                      v.string(),
                      v.metadata({ examples: ["Expected 'Status code is 400' to be truthy"] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['AssertionError'] })),
                  }),
                ),
              ),
              info: v.partial(
                v.object({
                  collectionUid: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'] }),
                  ),
                  finishedAt: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2016-12-04T14:30:26.000Z'] }),
                  ),
                  jobId: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['1e6ba2e3-1aaf-4c10-bd5f-905943284b2a'] }),
                  ),
                  monitorId: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['1e6b8970-fd13-4480-b011-b3b3e3cd271d'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Sample Collection monitor 1 #56'] }),
                  ),
                  startedAt: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2016-12-04T14:30:25.000Z'] }),
                  ),
                  status: v.pipe(v.string(), v.metadata({ examples: ['failed'] })),
                }),
              ),
              stats: v.partial(
                v.object({
                  assertions: v.partial(
                    v.object({
                      failed: v.pipe(v.number(), v.metadata({ examples: [1] })),
                      total: v.pipe(v.number(), v.metadata({ examples: [1] })),
                    }),
                  ),
                  requests: v.partial(
                    v.object({
                      failed: v.pipe(v.number(), v.metadata({ examples: [1] })),
                      total: v.pipe(v.number(), v.metadata({ examples: [3] })),
                    }),
                  ),
                }),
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
