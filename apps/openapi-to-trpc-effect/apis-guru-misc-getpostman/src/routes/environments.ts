import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const environmentsRouter = t.router({
  getEnvironments: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['357668d2-84f1-2264-438b-113095359f80'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Postman Cloud API'] }),
                ),
                owner: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['631643'] }),
                ),
                uid: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['631643-357668d2-84f1-2264-438b-113095359f80'],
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
  postEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Sample Environment Name (required)'],
                }),
              ),
              values: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    key: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['variable_name_1'] }),
                    ),
                    value: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['The value of the variable'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['f158266e-306b-4702-a2b9-e4ede7878b7a'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Sample Environment Name (required)'],
                }),
              ),
              uid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5665-f158266e-306b-4702-a2b9-e4ede7878b7a'],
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
  getEnvironmentsEnvironmentUid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ environment_uid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['84a119b6-f4b1-9120-5f11-a73b17818d70'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Postman Cloud API.template'] }),
              ),
              values: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    hovered: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    key: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['postman_api_key'] }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['text'] }),
                    ),
                    value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnvironmentsEnvironmentUid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment_uid: Schema.String,
          environment: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['New Name'] }),
              ),
              values: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    key: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['name'] }),
                    ),
                    value: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Bruce Wayne'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['357668d2-84f1-2264-438b-113095359f80'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['New Name'] }),
              ),
              uid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['631643-357668d2-84f1-2264-438b-113095359f80'],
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
  deleteEnvironmentsEnvironmentUid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ environment_uid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'],
                }),
              ),
              uid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5852-4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'],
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
