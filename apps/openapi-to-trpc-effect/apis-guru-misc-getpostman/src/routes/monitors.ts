import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const monitorsRouter = t.router({
  getMonitors: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitors: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['1e6b6c77-2031-42d0-9948-76d7251b2dd1'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['Batman & Sherlock Holmes Monitor'],
                  }),
                ),
                owner: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5852'] })),
                uid: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['5852-1e6b6c77-2031-42d0-9948-76d7251b2dd1'],
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitor: Schema.optionalKey(
            Schema.Struct({
              collection: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'],
                }),
              ),
              environment: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5852-8a4c21ea-2a36-40d1-a82d-d717fac9d6ef'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['This is a Monitor Name'] }),
              ),
              schedule: Schema.optionalKey(
                Schema.Struct({
                  cron: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['0 0 * * *'] }),
                  ),
                  timezone: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Asia/Kolkata'] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitor: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1e6b6dfd-7ba4-4590-9ee1-5948102d7797'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Monitor Name'] }),
              ),
              uid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5852-1e6b6dfd-7ba4-4590-9ee1-5948102d7797'],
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
  getMonitorsMonitorUid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ monitor_uid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitor: Schema.optionalKey(
            Schema.Struct({
              collectionUid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'],
                }),
              ),
              distribution: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              environmentUid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5851-8d05dd85-222c-1452-553b-e76a531b71ed'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'],
                }),
              ),
              lastRun: Schema.optionalKey(
                Schema.Struct({
                  finishedAt: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2020-03-25T15:45:31.340Z'] }),
                  ),
                  startedAt: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2020-03-25T15:45:29.218Z'] }),
                  ),
                  stats: Schema.optionalKey(
                    Schema.Struct({
                      assertions: Schema.optionalKey(
                        Schema.Struct({
                          failed: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                          ),
                          total: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [8] }),
                          ),
                        }),
                      ),
                      requests: Schema.optionalKey(
                        Schema.Struct({
                          total: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [4] }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  status: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['failed'] }),
                  ),
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Postman Echo Monitor'] }),
              ),
              notifications: Schema.optionalKey(
                Schema.Struct({
                  onError: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        email: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['john.appleseed@example.com'],
                          }),
                        ),
                      }),
                    ),
                  ),
                  onFailure: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        email: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['john.appleseed@example.com'],
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
              options: Schema.optionalKey(
                Schema.Struct({
                  followRedirects: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                  ),
                  requestDelay: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                  ),
                  requestTimeout: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [3000] }),
                  ),
                  strictSSL: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                  ),
                }),
              ),
              owner: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5852'] })),
              schedule: Schema.optionalKey(
                Schema.Struct({
                  cron: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['0 0 * * * *'] }),
                  ),
                  nextRun: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2016-11-30T09:30:00.000Z'] }),
                  ),
                  timezone: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Asia/Calcutta'] }),
                  ),
                }),
              ),
              uid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5852-1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'],
                }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitor_uid: Schema.String,
          monitor: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Updated Monitor Name'] }),
              ),
              schedule: Schema.optionalKey(
                Schema.Struct({
                  cron: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['*/5 * * * *'] }),
                  ),
                  timezone: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['America/Chicago'] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitor: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1e6b6e2a-c2ad-4090-b750-0df4e6624352'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Updated Monitor Name'] }),
              ),
              uid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5852-1e6b6e2a-c2ad-4090-b750-0df4e6624352'],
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
  deleteMonitorsMonitorUid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ monitor_uid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitor: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'],
                }),
              ),
              uid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5852-1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'],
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
  postMonitorsMonitorUidRun: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ monitor_uid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run: Schema.optionalKey(
            Schema.Struct({
              executions: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
                    item: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['b5e8d7dd-909c-4ba7-aef4-8609bc50b586'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['Sample POST Request'] }),
                        ),
                      }),
                    ),
                    request: Schema.optionalKey(
                      Schema.Struct({
                        body: Schema.optionalKey(
                          Schema.Struct({
                            contentLength: Schema.optionalKey(
                              Schema.Number.annotate({ jsonSchemaExamples: [18] }),
                            ),
                            mode: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['raw'] }),
                            ),
                          }),
                        ),
                        headers: Schema.optionalKey(
                          Schema.Struct({
                            accept: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['*/*'] }),
                            ),
                            'accept-encoding': Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['gzip, deflate'] }),
                            ),
                            'content-length': Schema.optionalKey(
                              Schema.Number.annotate({ jsonSchemaExamples: [18] }),
                            ),
                            'content-type': Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
                            ),
                          }),
                        ),
                        method: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['POST'] }),
                        ),
                        timestamp: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2016-12-04T14:30:26.025Z'],
                          }),
                        ),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['echo.getpostman.com/post'],
                          }),
                        ),
                      }),
                    ),
                    response: Schema.optionalKey(
                      Schema.Struct({
                        body: Schema.optionalKey(
                          Schema.Struct({
                            contentLength: Schema.optionalKey(
                              Schema.Number.annotate({ jsonSchemaExamples: [298] }),
                            ),
                          }),
                        ),
                        code: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [200] }),
                        ),
                        headers: Schema.optionalKey(
                          Schema.Struct({
                            connection: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['keep-alive'] }),
                            ),
                            'content-encoding': Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['gzip'] }),
                            ),
                            'content-type': Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
                            ),
                            date: Schema.optionalKey(
                              Schema.String.annotate({
                                jsonSchemaExamples: ['Sun, 04 Dec 2016 14:30:26 GMT'],
                              }),
                            ),
                            'transfer-encoding': Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['chunked'] }),
                            ),
                          }),
                        ),
                        responseSize: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [298] }),
                        ),
                        responseTime: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [26] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
              failures: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    assertion: Schema.optionalKey(
                      Schema.Struct({
                        'Status code is 400': Schema.optionalKey(
                          Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                        ),
                      }),
                    ),
                    executionId: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ["Expected 'Status code is 400' to be truthy"],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['AssertionError'] }),
                    ),
                  }),
                ),
              ),
              info: Schema.optionalKey(
                Schema.Struct({
                  collectionUid: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'],
                    }),
                  ),
                  finishedAt: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2016-12-04T14:30:26.000Z'] }),
                  ),
                  jobId: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['1e6ba2e3-1aaf-4c10-bd5f-905943284b2a'],
                    }),
                  ),
                  monitorId: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['1e6b8970-fd13-4480-b011-b3b3e3cd271d'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['Sample Collection monitor 1 #56'],
                    }),
                  ),
                  startedAt: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2016-12-04T14:30:25.000Z'] }),
                  ),
                  status: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['failed'] }),
                  ),
                }),
              ),
              stats: Schema.optionalKey(
                Schema.Struct({
                  assertions: Schema.optionalKey(
                    Schema.Struct({
                      failed: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                      ),
                      total: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                      ),
                    }),
                  ),
                  requests: Schema.optionalKey(
                    Schema.Struct({
                      failed: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                      ),
                      total: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [3] }),
                      ),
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
