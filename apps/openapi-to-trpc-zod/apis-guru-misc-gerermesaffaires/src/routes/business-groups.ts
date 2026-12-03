import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BusinessGroupSchema } from '../components'

const t = initTRPC.create()

export const businessGroupsRouter = t.router({
  getBusinessGroups: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
      }),
    )
    .output(z.array(BusinessGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessGroups: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Client Durand'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['P1234'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessGroups: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Client Durand'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessGroupsAll: t.procedure
    .input(z.object({ Name: z.string().exactOptional() }))
    .output(z.array(BusinessGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessGroupsId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) }))
    .output(
      z.intersection(
        z.intersection(
          BusinessGroupSchema,
          z.object({
            Id: z
              .string()
              .meta({ examples: ['P45IHFA'] })
              .exactOptional(),
          }),
        ),
        z.object({
          ModificationDate: z
            .string()
            .meta({ examples: ['20190325125042'] })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessGroupsIdSpaces: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        Name: z
          .string()
          .meta({ examples: ['Mon Entreprise'] })
          .exactOptional(),
        Type: z
          .enum(['private', 'enterprise', 'company', 'association'])
          .meta({ examples: ['private'] })
          .exactOptional(),
        RegistrationNumber: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          Id: z
            .string()
            .meta({ examples: ['P12345'] })
            .exactOptional(),
          ModificationDate: z
            .string()
            .meta({ examples: ['20190325125042'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Entreprise'] })
            .exactOptional(),
          RegistrationNumber: z
            .string()
            .meta({ examples: ['123456'] })
            .exactOptional(),
          Type: z
            .enum(['private', 'enterprise', 'company', 'association'])
            .meta({ examples: ['company'] })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessGroupsIdSpacesSpaceId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P18784'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpace: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['P18784'] }),
        body: z.object({
          Groups: z
            .union([z.literal('tax'), z.literal('wealth management'), z.literal('legal')])
            .meta({ examples: [['tax', 'legal']] })
            .exactOptional(),
          Role: z
            .enum(['collaborator', 'manager'])
            .meta({ examples: ['collaborator'] })
            .exactOptional(),
        }),
      }),
    )
    .output(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['P1234'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpaces: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['P18784'] }),
        body: z.object({
          Logo: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['NIFHAZFA07GA='] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['toto.png'] })
                .exactOptional(),
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Entreprise'] })
            .exactOptional(),
          TemplateSpaceId: z
            .string()
            .meta({ examples: ['PKOJOFOFKAOKF'] })
            .exactOptional(),
          Type: z
            .enum(['enterprise', 'company', 'association'])
            .meta({ examples: ['company'] })
            .exactOptional(),
        }),
      }),
    )
    .output(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['P1234'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
