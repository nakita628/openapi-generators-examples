import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const wageprojectionRouter = t.router({
  getWageprojectionCladataCollectiveLaborAgreementId: t.procedure
    .input(
      z.object({
        collectiveLaborAgreementId: z.uuid(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .int32()
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .int32()
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          z
            .object({
              version: z
                .object({
                  obsoleteDate: z.iso
                    .date()
                    .nullable()
                    .meta({
                      description:
                        'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                    })
                    .exactOptional(),
                  resourceVersion: z.iso
                    .date()
                    .meta({
                      description: 'The resource version of the object in the response',
                      examples: ['2018-12-31'],
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .meta({ description: 'The version of the resource' }),
          z
            .object({
              messages: z
                .array(
                  z.object({
                    code: z
                      .int32()
                      .meta({ description: 'Identifying code for the message', examples: [12] })
                      .exactOptional(),
                    description: z
                      .string()
                      .meta({ description: 'Describes the message', examples: ['<some warning>'] })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                        examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                      })
                      .exactOptional(),
                    properties: z
                      .array(z.string())
                      .meta({ description: 'An array that can contain additional information' })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                        examples: ['Warning'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description:
                'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
            }),
        ),
        z.object({
          content: z
            .object({
              collectiveLaborAgreement: z
                .object({
                  baseForCalculation: z
                    .array(
                      z.object({
                        baseType: z
                          .object({
                            key: z
                              .int32()
                              .meta({
                                description:
                                  'The number for the base type\n\n  0 = nvt\n\n  1\t=\tVakantiebijslag\n  \n  2\t=\tExtra periode salaris\n',
                                examples: [1],
                                readOnly: true,
                              })
                              .exactOptional(),
                            value: z
                              .string()
                              .max(14)
                              .meta({
                                description: 'The description baseType\n',
                                examples: ['Vakantiebijslag'],
                                readOnly: true,
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        description: z
                          .string()
                          .max(50)
                          .meta({ examples: ['vakantie toeslag'], readOnly: true })
                          .exactOptional(),
                        key: z
                          .int32()
                          .nullable()
                          .meta({
                            description: 'The key for the baseForCalculation',
                            examples: [1],
                            readOnly: true,
                          })
                          .exactOptional(),
                        percentage: z
                          .number()
                          .min(0.000001)
                          .max(999.999999)
                          .meta({ description: 'The percentage', examples: [8], readOnly: true })
                          .exactOptional(),
                        resultPayrollComponent: z
                          .object({
                            description: z
                              .string()
                              .max(14)
                              .meta({
                                description: 'The description of the payroll component\n',
                                examples: ['Output, VAKANTIE TOESL'],
                                readOnly: true,
                              })
                              .exactOptional(),
                            key: z
                              .int32()
                              .meta({
                                description:
                                  'The number for the payroll component. This number has meaning to payroll professionals using Loket.nl who often know many of them by heart.\n',
                                examples: [82],
                                readOnly: true,
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'A payroll component. These components are the core of the wage calculation software.\n`payrollComponents` is a metadata field within the payroll administration, loonmodel and cao context. Possible values can be managed by the user.\n',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  employments: z
                    .array(
                      z.object({
                        id: z
                          .uuid()
                          .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                          .meta({
                            description: 'The unique identifier of an object (GUID/UUID)',
                            examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                            readOnly: true,
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  name: z
                    .string()
                    .max(70)
                    .meta({
                      description: 'Name of the company',
                      examples: ['Voorbeeld B.V.'],
                      readOnly: true,
                    })
                    .exactOptional(),
                  nextYear: z
                    .object({
                      available: z
                        .boolean()
                        .meta({
                          description: 'Are next payroll years values available yes or no ?',
                          readOnly: true,
                        })
                        .exactOptional(),
                      status: z
                        .object({
                          key: z
                            .int32()
                            .meta({
                              description: 'The key for the status of the values',
                              examples: [1],
                              readOnly: true,
                            })
                            .exactOptional(),
                          value: z
                            .string()
                            .max(50)
                            .meta({
                              description: 'The status of the values',
                              examples: ['Definitive'],
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .nullable()
                        .exactOptional(),
                      year: z
                        .int32()
                        .meta({
                          description: 'The year for which the numbers are available',
                          examples: [2017],
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWageprojectionCollectivelaboragreements: t.procedure
    .input(
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .int32()
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .int32()
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          z.intersection(
            z
              .object({
                currentPage: z
                  .int()
                  .meta({ description: 'Current page returned in the response', examples: [2] })
                  .exactOptional(),
                pageSize: z
                  .int()
                  .meta({ description: 'Number of records in the response', examples: [250] })
                  .exactOptional(),
                totalPages: z
                  .int()
                  .meta({ description: 'Number of pages available', examples: [3] })
                  .exactOptional(),
                totalSize: z
                  .int()
                  .meta({
                    description: 'Total number of records, taking into account the given filter.',
                    examples: [650],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'data to be used for paging' }),
            z
              .object({
                version: z
                  .object({
                    obsoleteDate: z.iso
                      .date()
                      .nullable()
                      .meta({
                        description:
                          'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                      })
                      .exactOptional(),
                    resourceVersion: z.iso
                      .date()
                      .meta({
                        description: 'The resource version of the object in the response',
                        examples: ['2018-12-31'],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The version of the resource' }),
          ),
          z
            .object({
              messages: z
                .array(
                  z.object({
                    code: z
                      .int32()
                      .meta({ description: 'Identifying code for the message', examples: [12] })
                      .exactOptional(),
                    description: z
                      .string()
                      .meta({ description: 'Describes the message', examples: ['<some warning>'] })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                        examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                      })
                      .exactOptional(),
                    properties: z
                      .array(z.string())
                      .meta({ description: 'An array that can contain additional information' })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                        examples: ['Warning'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description:
                'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
            }),
        ),
        z.object({
          _embedded: z
            .array(
              z.object({
                id: z
                  .uuid()
                  .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                  .meta({
                    description: 'The unique identifier of an object (GUID/UUID)',
                    examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                    readOnly: true,
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .max(70)
                  .meta({
                    description: 'Name of the company',
                    examples: ['Voorbeeld B.V.'],
                    readOnly: false,
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
