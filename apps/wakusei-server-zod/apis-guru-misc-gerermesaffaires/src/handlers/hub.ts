import { os } from '@orpc/server'
import * as z from 'zod'

export const getHubBusinessGroupsIdMenus = os
  .route({
    method: 'GET',
    path: '/hub/business-groups/{Id}/menus',
    description:
      'Returns predefined folders and workbooks of the Hub for all the spaces of the business group',
    successDescription: 'menus tree of the hub/box',
  })
  .input(z.object({ Id: z.string().meta({ examples: ['P156HUFHA476'] }) }))
  .output(
    z.object({
      Menus: z
        .array(
          z.object({
            Class: z
              .string()
              .meta({ examples: ['Customer'] })
              .exactOptional(),
            Id: z
              .string()
              .meta({ examples: ['/F/Piozhgzihgiahgoi'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['My Folder'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      SpaceId: z
        .string()
        .meta({ examples: ['PFHIAH4684'] })
        .exactOptional(),
      SpaceName: z
        .string()
        .meta({ examples: ['Mon entreprise'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHubDocuments = os
  .route({
    method: 'POST',
    path: '/hub/documents',
    description:
      'Add a document (this document is analyzed to be saved in the correct folder and correct space)',
    successStatus: 201,
    successDescription: 'Id of documents created',
  })
  .input(
    z.object({
      Accounting: z
        .object({
          AccountedOn: z
            .string()
            .meta({ examples: ['20181202'] })
            .exactOptional(),
          Workbook: z
            .enum([
              'customer',
              'provider',
              'bank',
              'cashWoucher',
              'fiscal',
              'insurance',
              'social',
              'other',
              'permanent',
            ])
            .meta({ examples: ['fiscal'] })
            .exactOptional(),
          YearMonth: z
            .string()
            .meta({ examples: [201902] })
            .exactOptional(),
        })
        .exactOptional(),
      AddContractAllowed: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      Author: z
        .string()
        .meta({ examples: ['Antoine Dupond'] })
        .exactOptional(),
      Comment: z
        .string()
        .meta({ examples: ['my document'] })
        .exactOptional(),
      Date: z
        .string()
        .meta({ examples: ['20161203'] })
        .exactOptional(),
      File: z.object({
        Content64Encoded: z
          .string()
          .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Mon Document'] })
          .exactOptional(),
      }),
      Title: z.string().meta({ examples: ['Facture décembre'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHubMenus = os
  .route({
    method: 'GET',
    path: '/hub/menus',
    description: 'Returns predefined folders and workbooks of the Hub for all the spaces',
    successDescription: 'menus tree of the hub/box',
  })
  .output(
    z.object({
      Menus: z
        .array(
          z.object({
            Class: z
              .string()
              .meta({ examples: ['Customer'] })
              .exactOptional(),
            Id: z
              .string()
              .meta({ examples: ['/F/Piozhgzihgiahgoi'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['My Folder'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      SpaceId: z
        .string()
        .meta({ examples: ['PFHIAH4684'] })
        .exactOptional(),
      SpaceName: z
        .string()
        .meta({ examples: ['Mon entreprise'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHubMenusAll = os
  .route({
    method: 'GET',
    path: '/hub/menus/all',
    description:
      'Returns predefined folders and workbooks of the Hub for all the spaces and customer spaces',
    successDescription: 'menus tree of the hub',
  })
  .output(
    z.object({
      BusinessGroup: z
        .object({
          Id: z
            .string()
            .meta({ examples: ['Piozhgzihgiahgoi'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['My BusinessGroup'] })
            .exactOptional(),
        })
        .exactOptional(),
      Menus: z
        .array(
          z.object({
            Class: z
              .string()
              .meta({ examples: ['Customer'] })
              .exactOptional(),
            Id: z
              .string()
              .meta({ examples: ['/F/Piozhgzihgiahgoi'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['My Folder'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      SpaceId: z
        .string()
        .meta({ examples: ['PFHIAH4684'] })
        .exactOptional(),
      SpaceName: z
        .string()
        .meta({ examples: ['Mon entreprise'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHubPayslips = os
  .route({
    method: 'POST',
    path: '/hub/payslips',
    description:
      'Add a payslip (this document is analyzed to be saved in the correct folder and correct space)',
    successStatus: 201,
    successDescription: 'Id of documents created',
  })
  .input(
    z.object({
      Accounting: z
        .object({
          AccountedOn: z
            .string()
            .meta({ examples: ['20181202'] })
            .exactOptional(),
          Workbook: z
            .enum([
              'customer',
              'provider',
              'bank',
              'cashWoucher',
              'fiscal',
              'insurance',
              'social',
              'other',
              'permanent',
            ])
            .meta({ examples: ['fiscal'] })
            .exactOptional(),
          YearMonth: z
            .string()
            .meta({ examples: [201902] })
            .exactOptional(),
        })
        .exactOptional(),
      AddContractAllowed: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      Author: z
        .string()
        .meta({ examples: ['Antoine Dupond'] })
        .exactOptional(),
      Comment: z
        .string()
        .meta({ examples: ['my document'] })
        .exactOptional(),
      Date: z
        .string()
        .meta({ examples: ['20161203'] })
        .exactOptional(),
      File: z.object({
        Content64Encoded: z
          .string()
          .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Mon Document'] })
          .exactOptional(),
      }),
      Title: z.string().meta({ examples: ['Facture décembre'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHubSpacesSpaceIdDocuments = os
  .route({
    method: 'POST',
    path: '/hub/spaces/{spaceId}/documents',
    description:
      'Add a document in a space (this document is analyzed to be saved in the correct folder)',
    successStatus: 201,
    successDescription: 'Id of documents created',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Accounting: z
        .object({
          AccountedOn: z
            .string()
            .meta({ examples: ['20181202'] })
            .exactOptional(),
          Workbook: z
            .enum([
              'customer',
              'provider',
              'bank',
              'cashWoucher',
              'fiscal',
              'insurance',
              'social',
              'other',
              'permanent',
            ])
            .meta({ examples: ['fiscal'] })
            .exactOptional(),
          YearMonth: z
            .string()
            .meta({ examples: [201902] })
            .exactOptional(),
        })
        .exactOptional(),
      Author: z
        .string()
        .meta({ examples: ['Antoine Dupond'] })
        .exactOptional(),
      Code: z
        .string()
        .meta({ examples: ['COD'] })
        .exactOptional(),
      Comment: z
        .string()
        .meta({ examples: ['my document'] })
        .exactOptional(),
      Date: z
        .string()
        .meta({ examples: ['20161203'] })
        .exactOptional(),
      File: z.object({
        Content64Encoded: z
          .string()
          .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Mon Document'] })
          .exactOptional(),
      }),
      Title: z.string().meta({ examples: ['Facture décembre'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHubSpacesSpaceIdMenus = os
  .route({
    method: 'GET',
    path: '/hub/spaces/{spaceId}/menus',
    description: 'Returns predefined folders and workbooks of the Hub for the space',
    successDescription: 'menus of the hub',
  })
  .input(z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) }))
  .output(
    z.object({
      Folders: z
        .array(
          z.object({
            Id: z
              .string()
              .meta({ examples: ['PIHDOIAH81'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['My Folder'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      Workbooks: z.array(z.string().meta({ examples: ['customer'] })).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHubSpacesSpaceIdPayslips = os
  .route({
    method: 'POST',
    path: '/hub/spaces/{spaceId}/payslips',
    description:
      'Add a payslip in a space (this document is analyzed to be saved in the correct folder)',
    successStatus: 201,
    successDescription: 'Id of documents created',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Accounting: z
        .object({
          AccountedOn: z
            .string()
            .meta({ examples: ['20181202'] })
            .exactOptional(),
          Workbook: z
            .enum([
              'customer',
              'provider',
              'bank',
              'cashWoucher',
              'fiscal',
              'insurance',
              'social',
              'other',
              'permanent',
            ])
            .meta({ examples: ['fiscal'] })
            .exactOptional(),
          YearMonth: z
            .string()
            .meta({ examples: [201902] })
            .exactOptional(),
        })
        .exactOptional(),
      Author: z
        .string()
        .meta({ examples: ['Antoine Dupond'] })
        .exactOptional(),
      Code: z
        .string()
        .meta({ examples: ['COD'] })
        .exactOptional(),
      Comment: z
        .string()
        .meta({ examples: ['my document'] })
        .exactOptional(),
      Date: z
        .string()
        .meta({ examples: ['20161203'] })
        .exactOptional(),
      File: z.object({
        Content64Encoded: z
          .string()
          .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Mon Document'] })
          .exactOptional(),
      }),
      Title: z.string().meta({ examples: ['Facture décembre'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
