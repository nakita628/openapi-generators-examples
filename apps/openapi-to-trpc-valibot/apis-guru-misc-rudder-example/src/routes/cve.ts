import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CveCheckSchema, CveDetailsSchema } from '../components'

const t = initTRPC.create()

export const cveRouter = t.router({
  getCve: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('getAllCve'), v.description('The id of the action')),
        data: v.object({ CVEs: v.array(CveDetailsSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveCheck: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('checkCVE'), v.description('The id of the action')),
        data: v.object({ cveChecks: v.array(CveCheckSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCveCheckConfig: t.procedure
    .output(
      v.object({
        action: v.pipe(
          v.literal('getCVECheckConfiguration'),
          v.description('The id of the action'),
        ),
        data: v.partial(
          v.object({
            apiKey: v.pipe(
              v.string(),
              v.description('Token used by to contact the API to check CVE'),
            ),
            url: v.pipe(
              v.string(),
              v.description('Url used to check CVE'),
              v.metadata({ examples: ['https://api.rudder.io/cve/v1/'] }),
            ),
          }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveCheckConfig: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            apiKey: v.pipe(
              v.string(),
              v.description('Token used by to contact the API to check CVE'),
            ),
            url: v.pipe(
              v.string(),
              v.description('Url used to check CVE'),
              v.metadata({ examples: ['https://api.rudder.io/cve/v1/'] }),
            ),
          }),
        ),
        v.description('CVE check config'),
      ),
    )
    .output(
      v.object({
        action: v.pipe(
          v.literal('updateCVECheckConfiguration'),
          v.description('The id of the action'),
        ),
        data: v.partial(
          v.object({
            apiKey: v.pipe(
              v.string(),
              v.description('Token used by to contact the API to check CVE'),
            ),
            url: v.pipe(
              v.string(),
              v.description('Url used to check CVE'),
              v.metadata({ examples: ['https://api.rudder.io/cve/v1/'] }),
            ),
          }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCveCheckLast: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('getLastCVECheck'), v.description('The id of the action')),
        data: v.object({ CVEChecks: v.array(CveCheckSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveList: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            cveIds: v.array(
              v.pipe(
                v.string(),
                v.description('CVE id'),
                v.metadata({ examples: ['CVE-2019-5953'] }),
              ),
            ),
          }),
        ),
        v.description('cveList'),
      ),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getCVEList'), v.description('The id of the action')),
        data: v.object({ CVEs: v.array(CveDetailsSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveUpdate: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            url: v.pipe(
              v.string(),
              v.description('Url used to update CVE, will default to one set in config'),
              v.metadata({ examples: ['https://nvd.nist.gov/feeds/json/cve/1.1'] }),
            ),
            years: v.array(
              v.pipe(
                v.string(),
                v.description('Year of the CVE archive to download'),
                v.metadata({ examples: ['2019'] }),
              ),
            ),
          }),
        ),
        v.description('CVE update config'),
      ),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('updateCVE'), v.description('The id of the action')),
        data: v.object({
          CVEs: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveUpdateFs: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('readCVEfromFS'), v.description('The id of the action')),
        data: v.object({
          CVEs: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
