import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateRunnerResponseSchema,
  CreateRunnerSchema,
  RunnerFullSchema,
  RunnerHealthcheckSchema,
  RunnerSchema,
  RunnerSnapshotDtoSchema,
} from '../components'

const t = initTRPC.create()

export const runnersRouter = t.router({
  getRunners: t.procedure
    .input(z.object({ regionId: z.string().exactOptional() }))
    .output(z.array(RunnerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRunners: t.procedure
    .input(CreateRunnerSchema)
    .output(CreateRunnerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunnersMe: t.procedure.output(RunnerFullSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRunnersBySandboxSandboxId: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .output(RunnerFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunnersBySnapshotRef: t.procedure
    .input(z.object({ ref: z.string() }))
    .output(z.array(RunnerSnapshotDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunnersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRunnersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRunnersIdFull: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RunnerFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRunnersIdScheduling: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRunnersIdDraining: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRunnersHealthcheck: t.procedure.input(RunnerHealthcheckSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
