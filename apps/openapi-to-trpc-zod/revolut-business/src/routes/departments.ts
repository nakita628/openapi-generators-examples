import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DepartmentSchema, PageTokenSchema } from '../components'

const t = initTRPC.create()

export const departmentsRouter = t.router({
  getDepartments: t.procedure
    .input(
      z.object({
        limit: z.number().min(1).max(500).default(100).exactOptional(),
        page_token: PageTokenSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        departments: z.array(DepartmentSchema),
        next_page_token: z
          .string()
          .meta({
            description: 'Token to fetch the next page.\n\nOmitted when there are no more results.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDepartments: t.procedure
    .input(
      z.object({ name: z.string().max(100).meta({ description: 'The name of the department.' }) }),
    )
    .output(z.object({ id: z.uuid().meta({ description: 'The ID of the created department.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDepartmentsDepartmentId: t.procedure
    .input(
      z.object({
        department_id: z.uuid().meta({ examples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'] }),
      }),
    )
    .output(DepartmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDepartmentsDepartmentId: t.procedure
    .input(
      z.object({
        department_id: z.uuid().meta({ examples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDepartmentsDepartmentId: t.procedure
    .input(
      z.object({
        department_id: z.uuid().meta({ examples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'] }),
        name: z.string().max(100).meta({ description: 'The new name for the department.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
