import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DepartmentSchema, PageTokenSchema } from '../components'

const t = initTRPC.create()

export const departmentsRouter = t.router({
  getDepartments: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(500)), 100),
        page_token: v.optional(PageTokenSchema),
      }),
    )
    .output(
      v.object({
        departments: v.array(DepartmentSchema),
        next_page_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Token to fetch the next page.\n\nOmitted when there are no more results.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDepartments: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name of the department.'),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the created department.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDepartmentsDepartmentId: t.procedure
    .input(
      v.object({
        department_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'] }),
        ),
      }),
    )
    .output(DepartmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDepartmentsDepartmentId: t.procedure
    .input(
      v.object({
        department_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDepartmentsDepartmentId: t.procedure
    .input(
      v.object({
        department_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The new name for the department.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
