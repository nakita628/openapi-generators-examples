import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHubBusinessGroupsIdMenus = os
  .route({
    method: 'GET',
    path: '/hub/business-groups/{Id}/menus',
    description:
      'Returns predefined folders and workbooks of the Hub for all the spaces of the business group',
    successDescription: 'menus tree of the hub/box',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHubMenus = os
  .route({
    method: 'GET',
    path: '/hub/menus',
    description: 'Returns predefined folders and workbooks of the Hub for all the spaces',
    successDescription: 'menus tree of the hub/box',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHubSpacesSpaceIdMenus = os
  .route({
    method: 'GET',
    path: '/hub/spaces/{spaceId}/menus',
    description: 'Returns predefined folders and workbooks of the Hub for the space',
    successDescription: 'menus of the hub',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
