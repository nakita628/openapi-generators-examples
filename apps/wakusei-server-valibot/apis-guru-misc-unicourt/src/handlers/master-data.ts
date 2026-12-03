import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AreaOfLawResponseSchema,
  AreaOfLawSchema,
  AttorneyRepresentationTypeResponseSchema,
  AttorneyRepresentationTypeSchema,
  AttorneyTypeResponseSchema,
  AttorneyTypeSchema,
  CaseClassResponseSchema,
  CaseClassSchema,
  CaseRelationshipTypeResponseSchema,
  CaseRelationshipTypeSchema,
  CaseStatusGroupResponseSchema,
  CaseStatusGroupSchema,
  CaseStatusResponseSchema,
  CaseStatusSchema,
  CaseTypeGroupResponseSchema,
  CaseTypeGroupSchema,
  CaseTypeResponseSchema,
  CaseTypeSchema,
  CauseOfActionAdditionalDataResponseSchema,
  CauseOfActionAdditionalDataSchema,
  CauseOfActionGroupResponseSchema,
  CauseOfActionGroupSchema,
  CauseOfActionResponseSchema,
  CauseOfActionSchema,
  ChargeAdditionalDataResponseSchema,
  ChargeAdditionalDataSchema,
  ChargeDegreeResponseSchema,
  ChargeDegreeSchema,
  ChargeGroupResponseSchema,
  ChargeGroupSchema,
  ChargeResponseSchema,
  ChargeSchema,
  ChargeSeverityResponseSchema,
  ChargeSeveritySchema,
  CourtLocationResponseSchema,
  CourtLocationSchema,
  CourtResponseSchema,
  CourtSchema,
  CourtServiceStatusResponseSchema,
  CourtServiceStatusSchema,
  CourtSystemResponseSchema,
  CourtSystemSchema,
  CourtTypeResponseSchema,
  CourtTypeSchema,
  JudgeTypeResponseSchema,
  JudgeTypeSchema,
  JurisdictionGeoResponseSchema,
  JurisdictionGeoSchema,
  PartyRoleGroupResponseSchema,
  PartyRoleGroupSchema,
  PartyRoleResponseSchema,
  PartyRoleSchema,
} from '../components'

export const getMasterDataAreaOfLaw = os
  .route({
    method: 'GET',
    path: '/masterData/areaOfLaw',
    tags: ['Court Standards API'],
    summary: 'AreaOfLaw Object.',
    description:
      'Returns AreaOfLaw Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> AreaOfLawQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(AreaOfLawResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataAreaOfLawAreaOfLawId = os
  .route({
    method: 'GET',
    path: '/masterData/areaOfLaw/{areaOfLawId}',
    tags: ['Court Standards API'],
    summary: 'AreaOfLaw Object for the given AreaOfLaw Id.',
    description: 'AreaOfLaw Object for the given AreaOfLaw Id.\n',
    successDescription: 'Success',
  })
  .input(v.object({ areaOfLawId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(AreaOfLawSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataAttorneyRepresentationType = os
  .route({
    method: 'GET',
    path: '/masterData/attorneyRepresentationType',
    tags: ['Court Standards API'],
    summary: 'Attorney Representation Type Object.',
    description:
      'Returns Attorney Representation Type Objects.\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below Schema section. Schema --> AttorneyRepresentationTypeQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(AttorneyRepresentationTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeId = os
  .route({
    method: 'GET',
    path: '/masterData/attorneyRepresentationType/{attorneyRepresentationTypeId}',
    tags: ['Court Standards API'],
    summary: 'Attorney Representation Type Object for the given attorneyRepresentationTypeId.',
    description:
      'Returns Attorney Representation Type Object for the given attorneyRepresentationTypeId.\n',
    successDescription: 'Success',
  })
  .input(v.object({ attorneyRepresentationTypeId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(AttorneyRepresentationTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataAttorneyType = os
  .route({
    method: 'GET',
    path: '/masterData/attorneyType',
    tags: ['Court Standards API'],
    summary: 'Attorney Type Object.',
    description:
      'Returns Attorney Type Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below Schema section. Schema --> AttorneyTypeQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(AttorneyTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataAttorneyTypeAttorneyTypeId = os
  .route({
    method: 'GET',
    path: '/masterData/attorneyType/{attorneyTypeId}',
    tags: ['Court Standards API'],
    summary: 'Attorney Type Object for given Attorney Type Id.',
    description: 'Attorney Type Object for given Attorney Type Id.\n',
    successDescription: 'Success',
  })
  .input(v.object({ attorneyTypeId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(AttorneyTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCaseClass = os
  .route({
    method: 'GET',
    path: '/masterData/caseClass',
    tags: ['Court Standards API'],
    summary: 'Case Class Object.',
    description:
      'Returns Case Class information.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CaseClassQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CaseClassResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCaseClassCaseClassId = os
  .route({
    method: 'GET',
    path: '/masterData/caseClass/{caseClassId}',
    tags: ['Court Standards API'],
    summary: 'Case Class Object for the given Case Class Id.',
    description: 'Case Class for the given Case Class Id.\n',
    successDescription: 'Success',
  })
  .input(v.object({ caseClassId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CaseClassSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCaseRelationshipType = os
  .route({
    method: 'GET',
    path: '/masterData/caseRelationshipType',
    tags: ['Court Standards API'],
    summary: 'Case Relationship Type Object.',
    description:
      'Returns Case Relationship Type Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CaseRelationshipTypeQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CaseRelationshipTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCaseRelationshipTypeCaseRelationshipTypeId = os
  .route({
    method: 'GET',
    path: '/masterData/caseRelationshipType/{caseRelationshipTypeId}',
    tags: ['Court Standards API'],
    summary: 'Case Relationship Type Object for the given caseRelationshipTypeId.',
    description: 'Case Relationship Type Object for the given caseRelationshipTypeId.\n',
    successDescription: 'Success',
  })
  .input(v.object({ caseRelationshipTypeId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CaseRelationshipTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCaseStatus = os
  .route({
    method: 'GET',
    path: '/masterData/caseStatus',
    tags: ['Court Standards API'],
    summary: 'Case Status Object.',
    description:
      'Returns Case Status Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below Schema section. Schema --> CaseStatusQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CaseStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCaseStatusCaseStatusId = os
  .route({
    method: 'GET',
    path: '/masterData/caseStatus/{caseStatusId}',
    tags: ['Court Standards API'],
    summary: 'Returns the caseStatus information for the given caseStatusId.',
    description: 'Case Status Object for given Case Status Id.\n',
    successDescription: 'Success',
  })
  .input(v.object({ caseStatusId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CaseStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCaseStatusGroup = os
  .route({
    method: 'GET',
    path: '/masterData/caseStatusGroup',
    tags: ['Court Standards API'],
    summary: 'Case Status Group Object.',
    description:
      'Returns Case Status Group Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CaseStatusGroupQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CaseStatusGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCaseStatusGroupCaseStatusGroupId = os
  .route({
    method: 'GET',
    path: '/masterData/caseStatusGroup/{caseStatusGroupId}',
    tags: ['Court Standards API'],
    summary: 'Returns the caseStatusGroup information for the given caseStatusGroupId.',
    description: 'CaseStatusGroup information for the given Id.\n',
    successDescription: 'Success',
  })
  .input(v.object({ caseStatusGroupId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CaseStatusGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCaseType = os
  .route({
    method: 'GET',
    path: '/masterData/caseType',
    tags: ['Court Standards API'],
    summary: 'Case Type Object.',
    description:
      'Returns Case Type information.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CaseTypeQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CaseTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCaseTypeCaseTypeId = os
  .route({
    method: 'GET',
    path: '/masterData/caseType/{caseTypeId}',
    tags: ['Court Standards API'],
    summary: 'CaseType Object for given Case Type Id.',
    description: 'CaseType Object for the given Case Type Id.\n',
    successDescription: 'Success',
  })
  .input(v.object({ caseTypeId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CaseTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCaseTypeGroup = os
  .route({
    method: 'GET',
    path: '/masterData/caseTypeGroup',
    tags: ['Court Standards API'],
    summary: 'CaseTypeGroup Object.',
    description:
      'Returns CaseTypeGroup Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CaseTypeGroupQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CaseTypeGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCaseTypeGroupCaseTypeGroupId = os
  .route({
    method: 'GET',
    path: '/masterData/caseTypeGroup/{caseTypeGroupId}',
    tags: ['Court Standards API'],
    summary: 'CaseType Group for the given CaseType Group Id.',
    description: 'Returns CaseType Group for the given CaseType Group Id.\n',
    successDescription: 'Success',
  })
  .input(v.object({ caseTypeGroupId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CaseTypeGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCauseOfAction = os
  .route({
    method: 'GET',
    path: '/masterData/causeOfAction',
    tags: ['Court Standards API'],
    summary: 'CauseOfAction Object.',
    description:
      'Returns CauseOfAction Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CauseOfActionQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CauseOfActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCauseOfActionCauseOfActionId = os
  .route({
    method: 'GET',
    path: '/masterData/causeOfAction/{causeOfActionId}',
    tags: ['Court Standards API'],
    summary: 'CauseOfAction Object for the given causeOfActionId.',
    description: 'CauseOfAction Object for the given causeOfActionId.\n',
    successDescription: 'Success',
  })
  .input(v.object({ causeOfActionId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CauseOfActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCauseOfActionAdditionalData = os
  .route({
    method: 'GET',
    path: '/masterData/causeOfActionAdditionalData',
    tags: ['Court Standards API'],
    summary: 'CauseOfActionAdditionaData Object.',
    description:
      'Returns CauseOfActionAdditionaData Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CauseOfActionAdditionalDataQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CauseOfActionAdditionalDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataId = os
  .route({
    method: 'GET',
    path: '/masterData/causeOfActionAdditionalData/{causeOfActionAdditionalDataId}',
    tags: ['Court Standards API'],
    summary: 'CauseOfActionAdditionalData Object for the given causeOfActionAdditionalDataId.',
    description:
      'CauseOfActionAdditionalData Object for the given causeOfActionAdditionalDataId.\n',
    successDescription: 'Success',
  })
  .input(v.object({ causeOfActionAdditionalDataId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CauseOfActionAdditionalDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCauseOfActionGroup = os
  .route({
    method: 'GET',
    path: '/masterData/causeOfActionGroup',
    tags: ['Court Standards API'],
    summary: 'CauseOfActionGroup Object.',
    description:
      'Returns CauseOfActionGroup Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CauseOfActionGroupQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CauseOfActionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCauseOfActionGroupCauseOfActionGroupId = os
  .route({
    method: 'GET',
    path: '/masterData/causeOfActionGroup/{causeOfActionGroupId}',
    tags: ['Court Standards API'],
    summary: 'CauseOfActionGroup Object for the given causeOfActionGroupId.',
    description: 'CauseOfActionGroup Object for the given causeOfActionGroupId.\n',
    successDescription: 'Success',
  })
  .input(v.object({ causeOfActionGroupId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CauseOfActionGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCharge = os
  .route({
    method: 'GET',
    path: '/masterData/charge',
    tags: ['Court Standards API'],
    summary: 'Charge Object.',
    description:
      'Returns Charge Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> ChargeQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(ChargeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataChargeChargeId = os
  .route({
    method: 'GET',
    path: '/masterData/charge/{chargeId}',
    tags: ['Court Standards API'],
    summary: 'Charge Object for the given chargeId.',
    description: 'Charge Object for the given chargeId.\n',
    successDescription: 'Success',
  })
  .input(v.object({ chargeId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(ChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataChargeAdditionalData = os
  .route({
    method: 'GET',
    path: '/masterData/chargeAdditionalData',
    tags: ['Court Standards API'],
    summary: 'Charge Additional Data Object.',
    description:
      'Returns ChargeAdditionalData Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> ChargeAdditionalDataQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(ChargeAdditionalDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataChargeAdditionalDataChargeAdditionalDataId = os
  .route({
    method: 'GET',
    path: '/masterData/chargeAdditionalData/{chargeAdditionalDataId}',
    tags: ['Court Standards API'],
    summary: 'Charge Additional Data Object for the given chargeAdditionalDataId.',
    description: 'Charge Additional Data Object for the given chargeAdditionalDataId.\n',
    successDescription: 'Success',
  })
  .input(v.object({ chargeAdditionalDataId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(ChargeAdditionalDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataChargeDegree = os
  .route({
    method: 'GET',
    path: '/masterData/chargeDegree',
    tags: ['Court Standards API'],
    summary: 'ChargeDegree Object.',
    description:
      'Returns ChargeDegree Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> ChargeDegreeQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(ChargeDegreeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataChargeDegreeChargeDegreeId = os
  .route({
    method: 'GET',
    path: '/masterData/chargeDegree/{chargeDegreeId}',
    tags: ['Court Standards API'],
    summary: 'ChargeDegree Object for the given chargeDegreeId.',
    description: 'ChargeDegree Object for the given chargeDegreeId.\n',
    successDescription: 'Success',
  })
  .input(v.object({ chargeDegreeId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(ChargeDegreeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataChargeGroup = os
  .route({
    method: 'GET',
    path: '/masterData/chargeGroup',
    tags: ['Court Standards API'],
    summary: 'Charge Group Object.',
    description:
      'Returns Charge Group Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> ChargeGroupQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(ChargeGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataChargeGroupChargeGroupId = os
  .route({
    method: 'GET',
    path: '/masterData/chargeGroup/{chargeGroupId}',
    tags: ['Court Standards API'],
    summary: 'Charge Group Object for the given chargeGroupId.',
    description: 'Charge Group Object for the given chargeGroupId.\n',
    successDescription: 'Success',
  })
  .input(v.object({ chargeGroupId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(ChargeGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataChargeSeverity = os
  .route({
    method: 'GET',
    path: '/masterData/chargeSeverity',
    tags: ['Court Standards API'],
    summary: 'ChargeSeverity Object.',
    description:
      'Returns ChargeSeverity Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> ChargeSeverityQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(ChargeSeverityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataChargeSeverityChargeSeverityId = os
  .route({
    method: 'GET',
    path: '/masterData/chargeSeverity/{chargeSeverityId}',
    tags: ['Court Standards API'],
    summary: 'ChargeSeverity Object for the given chargeSeverityId.',
    description: 'ChargeSeverity Object for the given chargeSeverityId.\n',
    successDescription: 'Success',
  })
  .input(v.object({ chargeSeverityId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(ChargeSeveritySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCourt = os
  .route({
    method: 'GET',
    path: '/masterData/court',
    tags: ['Court Standards API'],
    summary: 'Court Objects.',
    description:
      'Returns the court information.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n        | **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CourtQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CourtResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCourtCourtId = os
  .route({
    method: 'GET',
    path: '/masterData/court/{courtId}',
    tags: ['Court Standards API'],
    summary: 'Court Object for given courtId.',
    description: 'Returns court information for given courtId.\n',
    successDescription: 'Success',
  })
  .input(v.object({ courtId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CourtSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCourtCourtIdAppealCourts = os
  .route({
    method: 'GET',
    path: '/masterData/court/{courtId}/appealCourts',
    tags: ['Court Standards API'],
    summary: 'Appeal Court Objects for given courtId.',
    description: 'Returns Appeal Court Objects for given courtId.\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      courtId: v.pipe(v.string(), v.codePoints(18)),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CourtResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCourtCourtIdCourtLocations = os
  .route({
    method: 'GET',
    path: '/masterData/court/{courtId}/courtLocations',
    tags: ['Court Standards API'],
    summary: 'Associated Court Location for given courtId.',
    description: 'Contains the Court Location Object for given courtId.\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      courtId: v.pipe(v.string(), v.codePoints(18)),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CourtLocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCourtCourtIdJurisdictionGeo = os
  .route({
    method: 'GET',
    path: '/masterData/court/{courtId}/jurisdictionGeo',
    tags: ['Court Standards API'],
    summary: 'Jurisdiction Geo Objects for given courtId.',
    description: 'Returns Jurisdiction Geo Objects for given courtId.\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      courtId: v.pipe(v.string(), v.codePoints(18)),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('state'), 'state'), v.metadata({ examples: ['state'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(JurisdictionGeoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCourtLocation = os
  .route({
    method: 'GET',
    path: '/masterData/courtLocation',
    tags: ['Court Standards API'],
    summary: 'Courthouse Object.',
    description:
      'Returns the Courthouse Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CourtLocationQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CourtLocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCourtLocationCourtLocationId = os
  .route({
    method: 'GET',
    path: '/masterData/courtLocation/{courtLocationId}',
    tags: ['Court Standards API'],
    summary: 'Courthouse Object for given Court Location Id.',
    description: 'Contains the Court Location Object.\n',
    successDescription: 'Success',
  })
  .input(v.object({ courtLocationId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CourtLocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCourtLocationCourtLocationIdCourts = os
  .route({
    method: 'GET',
    path: '/masterData/courtLocation/{courtLocationId}/courts',
    tags: ['Court Standards API'],
    summary: 'Associated Court for given Court Location.',
    description: 'Returns Associated Court for given Court Location.\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      courtLocationId: v.pipe(v.string(), v.codePoints(18)),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CourtResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCourtServiceStatus = os
  .route({
    method: 'GET',
    path: '/masterData/courtServiceStatus',
    tags: ['Court Standards API'],
    summary: 'Court Service Status Object.',
    description:
      'Returns Court Service Status Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CourtServiceStatusQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CourtServiceStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCourtServiceStatusCourtServiceStatusId = os
  .route({
    method: 'GET',
    path: '/masterData/courtServiceStatus/{courtServiceStatusId}',
    tags: ['Court Standards API'],
    summary: 'Court Service Status Object for the given courtServiceStatusId.',
    description: 'Court Service Status Object for the given courtServiceStatusId.\n',
    successDescription: 'Success',
  })
  .input(v.object({ courtServiceStatusId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CourtServiceStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCourtSystem = os
  .route({
    method: 'GET',
    path: '/masterData/courtSystem',
    tags: ['Court Standards API'],
    summary: 'Court System Objects.',
    description:
      'Returns the Court System Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n        | **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CourtSystemQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CourtSystemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCourtSystemCourtSystemId = os
  .route({
    method: 'GET',
    path: '/masterData/courtSystem/{courtSystemId}',
    tags: ['Court Standards API'],
    summary: 'Court System Object for given courtSystemId.',
    description: 'Contains the Court System object.\n',
    successDescription: 'Success',
  })
  .input(v.object({ courtSystemId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CourtSystemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCourtType = os
  .route({
    method: 'GET',
    path: '/masterData/courtType',
    tags: ['Court Standards API'],
    summary: 'Court Type Objects.',
    description:
      'Returns the Court Type Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n        | **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CourtTypeQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CourtTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataCourtTypeCourtTypeId = os
  .route({
    method: 'GET',
    path: '/masterData/courtType/{courtTypeId}',
    tags: ['Court Standards API'],
    summary: 'Court Type Object for given courtTypeId.',
    description: 'Contains the Court Type Object.\n',
    successDescription: 'Success',
  })
  .input(v.object({ courtTypeId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CourtTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataJudgeType = os
  .route({
    method: 'GET',
    path: '/masterData/judgeType',
    tags: ['Court Standards API'],
    summary: 'Judge Type Object.',
    description:
      'Returns Judge Type Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> JudgeTypeQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(JudgeTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataJudgeTypeJudgeTypeId = os
  .route({
    method: 'GET',
    path: '/masterData/judgeType/{judgeTypeId}',
    tags: ['Court Standards API'],
    summary: 'Judge Type Object for the given judgeTypeId.',
    description: 'Judge Type Object for the given judgeTypeId.\n',
    successDescription: 'Success',
  })
  .input(v.object({ judgeTypeId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(JudgeTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataJurisdictionGeo = os
  .route({
    method: 'GET',
    path: '/masterData/jurisdictionGeo',
    tags: ['Court Standards API'],
    summary: 'Jurisdiction Geo Object.',
    description:
      'Returns the Jurisdiction Geo Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> JurisdictionGeoQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('state'), 'state'), v.metadata({ examples: ['state'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(JurisdictionGeoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataJurisdictionGeoJurisdictionGeoId = os
  .route({
    method: 'GET',
    path: '/masterData/jurisdictionGeo/{jurisdictionGeoId}',
    tags: ['Court Standards API'],
    summary: 'Jurisdiction Geo Object for given Jurisdiction Geo Id.',
    description: 'Returns the Jurisdiction Geo Object for given Jurisdiction Geo Id.\n',
    successDescription: 'Success',
  })
  .input(v.object({ jurisdictionGeoId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(JurisdictionGeoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataJurisdictionGeoJurisdictionGeoIdCourts = os
  .route({
    method: 'GET',
    path: '/masterData/jurisdictionGeo/{jurisdictionGeoId}/courts',
    tags: ['Court Standards API'],
    summary: 'Associated Court for given Jurisdiction Geo.',
    description: 'Returns Associated Court for given Jurisdiction Geo.\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      jurisdictionGeoId: v.pipe(v.string(), v.codePoints(18)),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(CourtResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataPartyRole = os
  .route({
    method: 'GET',
    path: '/masterData/partyRole',
    tags: ['Court Standards API'],
    summary: 'Party Role Object.',
    description:
      'Returns Party Role Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> PartyRoleQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(PartyRoleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataPartyRolePartyRoleId = os
  .route({
    method: 'GET',
    path: '/masterData/partyRole/{partyRoleId}',
    tags: ['Court Standards API'],
    summary: 'Party Role Object.',
    description: 'Returns Party Role Object for given Party Role Id.\n',
    successDescription: 'Success',
  })
  .input(v.object({ partyRoleId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(PartyRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataPartyRoleGroup = os
  .route({
    method: 'GET',
    path: '/masterData/partyRoleGroup',
    tags: ['Court Standards API'],
    summary: 'Party Role Group Object.',
    description:
      'Returns Party Role Group Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> PartyRoleGroupQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sort: v.optional(
        v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
      ),
      order: v.optional(
        v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.metadata({ examples: ['asc'] })),
      ),
    }),
  )
  .output(PartyRoleGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMasterDataPartyRoleGroupPartyRoleGroupId = os
  .route({
    method: 'GET',
    path: '/masterData/partyRoleGroup/{partyRoleGroupId}',
    tags: ['Court Standards API'],
    summary: 'Party Role Group Object.',
    description: 'Returns Party Role Group Object for given Party Role Group Id.\n',
    successDescription: 'Success',
  })
  .input(v.object({ partyRoleGroupId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(PartyRoleGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
