import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const environmentsRouter = t.router({
  getEnvironments: t.procedure
    .output(
      v.partial(
        v.object({
          environments: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['357668d2-84f1-2264-438b-113095359f80'] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['Postman Cloud API'] })),
                owner: v.pipe(v.string(), v.metadata({ examples: ['631643'] })),
                uid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['631643-357668d2-84f1-2264-438b-113095359f80'] }),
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
      v.partial(
        v.object({
          environment: v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.metadata({ examples: ['Sample Environment Name (required)'] }),
              ),
              values: v.array(
                v.partial(
                  v.object({
                    key: v.pipe(v.string(), v.metadata({ examples: ['variable_name_1'] })),
                    value: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['The value of the variable'] }),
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
      v.partial(
        v.object({
          environment: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['f158266e-306b-4702-a2b9-e4ede7878b7a'] }),
              ),
              name: v.pipe(
                v.string(),
                v.metadata({ examples: ['Sample Environment Name (required)'] }),
              ),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5665-f158266e-306b-4702-a2b9-e4ede7878b7a'] }),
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
    .input(v.object({ environment_uid: v.string() }))
    .output(
      v.partial(
        v.object({
          environment: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['84a119b6-f4b1-9120-5f11-a73b17818d70'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['Postman Cloud API.template'] })),
              values: v.array(
                v.partial(
                  v.object({
                    enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    hovered: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    key: v.pipe(v.string(), v.metadata({ examples: ['postman_api_key'] })),
                    type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                    value: v.pipe(v.string(), v.metadata({ examples: [''] })),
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
      v.object({
        environment_uid: v.string(),
        environment: v.optional(
          v.partial(
            v.object({
              name: v.pipe(v.string(), v.metadata({ examples: ['New Name'] })),
              values: v.array(
                v.partial(
                  v.object({
                    key: v.pipe(v.string(), v.metadata({ examples: ['name'] })),
                    value: v.pipe(v.string(), v.metadata({ examples: ['Bruce Wayne'] })),
                  }),
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          environment: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['357668d2-84f1-2264-438b-113095359f80'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['New Name'] })),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['631643-357668d2-84f1-2264-438b-113095359f80'] }),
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
    .input(v.object({ environment_uid: v.string() }))
    .output(
      v.partial(
        v.object({
          environment: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'] }),
              ),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'] }),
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
