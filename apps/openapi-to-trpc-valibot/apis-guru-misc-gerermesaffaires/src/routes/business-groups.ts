import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BusinessGroupSchema } from '../components'

const t = initTRPC.create()

export const businessGroupsRouter = t.router({
  getBusinessGroups: t.procedure
    .input(v.partial(v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })) })))
    .output(v.array(BusinessGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessGroups: t.procedure
    .input(
      v.partial(
        v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })) }),
      ),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessGroups: t.procedure
    .input(
      v.partial(
        v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessGroupsAll: t.procedure
    .input(v.partial(v.object({ Name: v.string() })))
    .output(v.array(BusinessGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }))
    .output(
      v.intersect([
        BusinessGroupSchema,
        v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
        v.partial(
          v.object({
            ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessGroupsIdSpaces: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] }))),
        Type: v.optional(
          v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['private'] }),
          ),
        ),
        RegistrationNumber: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
            ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
            RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
            Type: v.pipe(
              v.picklist(['private', 'enterprise', 'company', 'association']),
              v.metadata({ examples: ['company'] }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessGroupsIdSpacesSpaceId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpace: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        body: v.partial(
          v.object({
            Groups: v.pipe(
              v.union([v.literal('tax'), v.literal('wealth management'), v.literal('legal')]),
              v.metadata({ examples: [['tax', 'legal']] }),
            ),
            Role: v.pipe(
              v.picklist(['collaborator', 'manager']),
              v.metadata({ examples: ['collaborator'] }),
            ),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpaces: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        body: v.partial(
          v.object({
            Logo: v.partial(
              v.object({
                Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['NIFHAZFA07GA='] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['toto.png'] })),
              }),
            ),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
            TemplateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PKOJOFOFKAOKF'] })),
            Type: v.pipe(
              v.picklist(['enterprise', 'company', 'association']),
              v.metadata({ examples: ['company'] }),
            ),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
