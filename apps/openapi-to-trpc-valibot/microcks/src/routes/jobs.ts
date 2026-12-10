import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CounterSchema,
  ImportJobSchema,
  MetadataSchema,
  SecretRefSchema,
  ServiceRefSchema,
} from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
          name: v.string(),
        }),
      ),
    )
    .output(v.array(ImportJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobs: t.procedure
    .input(ImportJobSchema)
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ImportJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.pipe(v.string(), v.description('Unique distinct name of this ImportJob')),
        repositoryUrl: v.pipe(
          v.string(),
          v.description('URL of mocks and tests repository artifact'),
        ),
        repositoryDisableSSLValidation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to disable SSL certificate verification when checking repository',
            ),
          ),
        ),
        frequency: v.optional(v.pipe(v.string(), v.description('Reserved for future usage'))),
        createdDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Creation date for this ImportJob'),
          ),
        ),
        lastImportDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date last import was done'),
          ),
        ),
        lastImportError: v.optional(
          v.pipe(v.string(), v.description('Error message of last import (if any)')),
        ),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this ImportJob is active (ie. scheduled for execution)'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Etag of repository URL during previous import. Is used for not re-importing if no recent changes',
            ),
          ),
        ),
        serviceRefs: v.optional(
          v.pipe(
            v.array(ServiceRefSchema),
            v.description('References of Services discovered when checking repository'),
          ),
        ),
        metadata: v.optional(v.pipe(MetadataSchema, v.description('Metadata of ImportJob'))),
        secretRef: v.optional(
          v.pipe(
            SecretRefSchema,
            v.description('Reference of a Secret to used when checking repository'),
          ),
        ),
        mainArtifact: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag telling if considered as primary or secondary artifact. Default to `true`',
            ),
          ),
        ),
      }),
    )
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putJobsIdActivate: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putJobsIdStart: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putJobsIdStop: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsCount: t.procedure.output(CounterSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
