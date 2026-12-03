import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const hubRouter = t.router({
  getHubBusinessGroupsIdMenus: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }))
    .output(
      v.partial(
        v.object({
          Menus: v.array(
            v.partial(
              v.object({
                Class: v.pipe(v.string(), v.metadata({ examples: ['Customer'] })),
                Id: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
              }),
            ),
          ),
          SpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
          SpaceName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubDocuments: t.procedure
    .input(
      v.object({
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
        ),
        AddContractAllowed: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubMenus: t.procedure
    .output(
      v.partial(
        v.object({
          Menus: v.array(
            v.partial(
              v.object({
                Class: v.pipe(v.string(), v.metadata({ examples: ['Customer'] })),
                Id: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
              }),
            ),
          ),
          SpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
          SpaceName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubMenusAll: t.procedure
    .output(
      v.partial(
        v.object({
          BusinessGroup: v.partial(
            v.object({
              Id: v.pipe(v.string(), v.metadata({ examples: ['Piozhgzihgiahgoi'] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['My BusinessGroup'] })),
            }),
          ),
          Menus: v.array(
            v.partial(
              v.object({
                Class: v.pipe(v.string(), v.metadata({ examples: ['Customer'] })),
                Id: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
              }),
            ),
          ),
          SpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
          SpaceName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubPayslips: t.procedure
    .input(
      v.object({
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
        ),
        AddContractAllowed: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubSpacesSpaceIdDocuments: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
        ),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['COD'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubSpacesSpaceIdMenus: t.procedure
    .input(v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }))
    .output(
      v.partial(
        v.object({
          Folders: v.array(
            v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['PIHDOIAH81'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
              }),
            ),
          ),
          Workbooks: v.array(v.pipe(v.string(), v.metadata({ examples: ['customer'] }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubSpacesSpaceIdPayslips: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
        ),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['COD'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
