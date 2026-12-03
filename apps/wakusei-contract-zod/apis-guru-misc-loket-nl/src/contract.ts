import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getAchmeainsurancecontracts: oc
    .route({
      method: 'GET',
      path: '/achmeainsurancecontracts',
      tags: ['Achmea'],
      summary: 'list of insurance contracts',
      description:
        '__Activity name :__ GetAchmeaInsuranceContractsByUserId\nGet a list of all Achmea insurance contracts accessible to the current user\n',
    })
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getAchmeainsurancecontractsAchmeaInsuranceContractIdInsuredwagecalculationpercentages: oc
    .route({
      method: 'GET',
      path: '/achmeainsurancecontracts/{achmeaInsuranceContractId}/insuredwagecalculationpercentages',
      tags: ['Achmea'],
      summary: 'list of wage percentages for an insurance contract',
      description:
        '__Activity name :__ GetWagePercentagesByAchmeaInsuranceContractId\n\nGet a list of all wage percentages (year-end bonus and holiday allowance percentages) for an Achmea insurance contract.\n',
    })
    .input(
      z.object({
        achmeaInsuranceContractId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getAowDate: oc
    .route({
      method: 'GET',
      path: '/aowDate',
      tags: ['AOW date'],
      summary: 'Acquire the AOW date',
      description:
        '__Activity name:__ GetAowDateByDateOfBirth\n\nThis endpoint allows the user to acquire the AOW date of an employee.\n',
    })
    .input(z.object({ dateOfBirth: z.iso.date() })),
  getApplicationsApplicationIdAuthorizations: oc
    .route({
      method: 'GET',
      path: '/applications/{applicationId}/authorizations',
      tags: ['Application'],
      summary: 'Authorizations for the application',
      description:
        '__Activity name :__ GetApplicationAuthorizationsByApplicationId\n\nGet the authorizations of the application.\nWe expose which activities are accessable by the application and which "rechten" and "producten" are required for the user/employer to enable those activities.\n',
    })
    .input(z.object({ applicationId: z.uuid() })),
  getApplicationsApplicationIdLogo: oc
    .route({
      method: 'GET',
      path: '/applications/{applicationId}/logo',
      tags: ['Application'],
      summary: 'Download the application logo',
      description:
        '__Activity name :__ GetApplicationLogo\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n\nGet the logo of the application. In case no logo is know the service will return a 404.',
    })
    .input(z.object({ applicationId: z.uuid() })),
  getChamberofcommerceChamberOfCommerceNumberCompanyinformation: oc
    .route({
      method: 'GET',
      path: '/chamberofcommerce/{chamberOfCommerceNumber}/companyinformation',
      tags: ['Chamber of commerce'],
      summary: 'Acquire company information',
      description:
        '__Activity name:__ GetCompanyInformationByChamberOfCommerceNumber\n\nThis endpoint allows the user to acquire basic company information for a specific chamber of commerce number.\n',
    })
    .input(z.object({ chamberOfCommerceNumber: z.string() })),
  getDatanewbusinessFunctions: oc.route({
    method: 'GET',
    path: '/datanewbusiness/functions',
    tags: ['Data New Business'],
    summary: 'Get a list of functions',
    description:
      '__Activity name :__  GetDataNewBusinessFunctions <br/> Get a list of functions known by Data New Business. <br/>\n',
  }),
  getDatanewbusinessToken: oc.route({
    method: 'GET',
    path: '/datanewbusiness/token',
    tags: ['Data New Business'],
    summary: 'Get Data New Business token',
    description:
      '__Activity name :__ GetDataNewBusinessToken\n\nGet a token for calling the Data New Business (DNB) API.  DNB is a part of Van Spaendonck and with its API, DNB provides users data-based insights such as the salary checker. \n',
  }),
  getLocationservicesAddress: oc
    .route({
      method: 'GET',
      path: '/locationservices/address',
      tags: ['Address'],
      summary: 'Acquire the address for a combination of `postalCode` and `houseNumber`',
      description:
        '__Activity name :__  GetAddressyByPostalCodeAndHouseNumber <br/> Acquire the address for a combination of `postalCode` and `houseNumber`.  Only Dutch addresses are supported. Both the postalCode and houseNumber have to be specified as query parameters to perform a succesful call to this endpoint. The city and street name returned by this endpoint are according to the nen standard     <br/>\n',
    })
    .input(
      z.object({
        postalCode: z.string(),
        houseNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getProviders: oc
    .route({
      method: 'GET',
      path: '/providers',
      tags: ['Provider'],
      summary: 'List of providers',
      description:
        '__Activity name :__ GetProvidersByUser\n\nGet a list of all providers accessible to the current user.\nNote: With the current functioning of Loket, the list will always contain 1 provider.\n\nNote: This endpoint is typically not relevant for most external parties, as the GetEmployerByUser endpoint will be much more relevant as starting point.\n',
    })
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersApplicationsetsApplicationSetId: oc
    .route({
      method: 'PUT',
      path: '/providers/applicationsets/{applicationSetId}',
      tags: ['Applicationsets'],
      summary: 'Edit the details of an applicationset',
      description:
        '__Activity name:__ PutProviderApplicationSetByApplicationSetId\n\n\n Edit the details for an applicationset.\n',
    })
    .input(z.object({ applicationSetId: z.uuid() })),
  deleteProvidersApplicationsetsApplicationSetId: oc
    .route({
      method: 'DELETE',
      path: '/providers/applicationsets/{applicationSetId}',
      tags: ['Applicationsets'],
      summary: 'Delete a specific applicationset',
      description:
        '__Activity name:__ DeleteProviderApplicationSetByApplicationSetId\n\nDelete an applicationset for the provider\n',
    })
    .input(z.object({ applicationSetId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersAuthorizationsetsAuthorizationsetid: oc
    .route({
      method: 'GET',
      path: '/providers/authorizationsets/{authorizationsetid}',
      tags: ['Authorization sets'],
      summary: 'Details of a authorization set',
      description:
        '__Activity name :__ GetAuthorizationSetsByAuthorizationSetId \n\n\n Details of an authorization set. \n',
    })
    .input(z.object({ authorizationsetid: z.string(), authorizationSetId: z.uuid() })),
  deleteProvidersEmailidentitiesEmailIdentityId: oc
    .route({
      method: 'DELETE',
      path: '/providers/emailidentities/{emailIdentityId}',
      tags: ['EmailIdentities'],
      summary: 'Delete an EmailIdentity for a provider',
      description:
        "__Activity name:__ DeleteEmailIdentityByEmailIdentityId\n    \n\nDelete an EmailIdentity for a provider. An EmailIdentity can only be deleted when it's not used in an emailTemplate.\n",
    })
    .input(z.object({ emailIdentityId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  postProvidersEmailidentitiesEmailIdentityIdSendtestemail: oc
    .route({
      method: 'POST',
      path: '/providers/emailidentities/{emailIdentityId}/sendtestemail',
      tags: ['EmailIdentities'],
      summary: 'Provider emailIdentity test email',
      description:
        '__Activity name:__ PostSendProviderTestemailByEmailIdentityId\n    \n\nSend an email to test the email identity configuration. \n',
      successStatus: 201,
      successDescription: 'OK. The test email has been sent.',
    })
    .input(z.object({ emailIdentityId: z.uuid() })),
  getProvidersEmployers: oc
    .route({
      method: 'GET',
      path: '/providers/employers',
      tags: ['Employer'],
      summary: 'List of employers',
      description:
        "__Activity name :__ GetEmployersByUserId\n\nGet a list of all employers accessible to the current user\n\nPlease note the following general remark regarding the Loket API. If an id is required as a path parameter, in almost all cases the UUID of the specific resource should be used. In the employer resource this corresponds to the the 'id' field, as is typical. (so do NOT use employerNumber as your path parameter for any following requests)\n",
    })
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  patchProvidersEmployersAnnouncements: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/announcements',
      tags: ['Announcement'],
      summary: 'Mark one or more announcements as read.',
      description:
        '__Activity name :__ PatchAnnouncementsByEmployerId\n\nMark announcements as read\n',
    })
    .input(
      z.array(
        z.object({
          action: z
            .literal('markAsRead')
            .meta({ description: 'The action to perform on the announcement', readOnly: false }),
          id: z
            .uuid()
            .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .meta({
              description: 'The unique identifier of an object (GUID/UUID)',
              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
              readOnly: false,
            }),
        }),
      ),
    ),
  getProvidersEmployersBenefitinkindtypesBenefitInKindTypeId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/benefitinkindtypes/{benefitInKindTypeId}',
      tags: ['Benefit in kind type'],
      summary: 'Details of an benefit in kind type',
      description:
        '__Activity name :__ GetBenefitInKindTypeByBenefitInKindTypeId\n\nGet the details of an benefit in kind type\n',
    })
    .input(
      z.object({
        benefitInKindTypeId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersBenefitinkindtypesBenefitInKindTypeId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/benefitinkindtypes/{benefitInKindTypeId}',
      tags: ['Benefit in kind type'],
      summary: 'Edit an benefit in kind type record',
      description: '__Activity name :__ PutBenefitInKindTypeByBenefitInKindTypeId\n',
    })
    .input(z.object({ benefitInKindTypeId: z.uuid() })),
  deleteProvidersEmployersBenefitinkindtypesBenefitInKindTypeId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/benefitinkindtypes/{benefitInKindTypeId}',
      tags: ['Benefit in kind type'],
      summary: 'Delete an benefit in kind type record',
      description:
        '__Activity name :__ DeleteBenefitInKindTypeByBenefitInKindTypeId\n\nDelete an existing benefit in kind type record\n',
    })
    .input(z.object({ benefitInKindTypeId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  patchProvidersEmployersConceptemployeesImportPayrollAdministrationId: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/conceptemployees/import/{payrollAdministrationId}',
      tags: ['Import'],
      summary: 'Import concept employees via a file',
      description:
        '__Activity name :__ PatchImportConceptEmployeesByPayrollAdministrationId\n\n__Metadata:__ No metadata\n\nCurrently supported file is the payroll tax return XML (year 2022 or later).\n',
    })
    .input(z.object({ payrollAdministrationId: z.string(), conceptEmployeeId: z.uuid() })),
  getProvidersEmployersConceptemployeesMetadataPayrollAdministrationPayrollAdministrationIdPayScalePayscaleKeyPaygradePaygradeKey:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/conceptemployees/metadata/payrollAdministration/{payrollAdministrationId}/payScale/{payscaleKey}/paygrade/{paygradeKey}',
        tags: ['Paygrade'],
        summary: 'Paygrade metadata for concept employee',
        description:
          '__Activity name :__ GetConceptEmployeePayGradeMetaDataByPayrollAdministrationIdAndPayscaleKeyAndPayGradeKey\n\nAcquire data on a specific paygrade, this consists of a list of paygrade values and their respective startDates.\n\nIf a valid `date` parameter is included in the call, the list will consists of one item that is applicable for that date.\n',
      })
      .input(
        z.object({
          payrollAdministrationId: z.uuid(),
          payscaleKey: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          paygradeKey: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          date: z.iso.date().exactOptional(),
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
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .default(1)
            .meta({ examples: [2] })
            .exactOptional(),
          pageSize: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .default(250)
            .meta({ examples: [20] })
            .exactOptional(),
        }),
      ),
  getProvidersEmployersConceptemployeesMinimizedConceptEmployeeId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/conceptemployees/minimized/{conceptEmployeeId}',
      tags: ['Concept employee'],
      summary: 'Details of a concept employee with fewer fields.',
      description:
        '__Activity name :__ GetConceptEmployeeMinimizedByConceptEmployeeId\n\n\n Get the details of a concept employee with fewer fields\n',
    })
    .input(z.object({ conceptEmployeeId: z.uuid() })),
  putProvidersEmployersConceptemployeesMinimizedConceptEmployeeId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/conceptemployees/minimized/{conceptEmployeeId}',
      tags: ['Concept employee'],
      summary: 'Edit the details of a concept employee with fewer fields.',
      description:
        '__Activity name :__ PutConceptEmployeeMinimizedByConceptEmployeeId\n\nEdit the details of a concept employee with fewer fields.\n\n* Possible options (metadata) for generic fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the URL.\n',
    })
    .input(z.object({ conceptEmployeeId: z.uuid() })),
  getProvidersEmployersConceptemployeesConceptEmployeeId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}',
      tags: ['Concept employee'],
      summary: 'Details of a concept employee',
      description:
        '__Activity name :__ GetConceptEmployeeByConceptEmployeeId\n\n\n Get the details of a concept employee\n',
    })
    .input(z.object({ conceptEmployeeId: z.uuid() })),
  putProvidersEmployersConceptemployeesConceptEmployeeId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}',
      tags: ['Concept employee'],
      summary: 'Edit the details of a concept employee',
      description:
        '__Activity name :__ PutConceptEmployeeByConceptEmployeeId\n\nEdit the details of a concept employee\n\n* Possible options (metadata) for generic fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the URL.\n* Possible options dependent on a specific payrollAdministration can be acquired via `../providers/employers/conceptemployees/metadata/payrollAdministration/{payrollAdministrationId}`.\n* Possible options for payGrade can be acquired via `../providers/employers/conceptemployees/metadata/payrolladministration/{payrollAdministrationId}/payscale/{payScaleKey}`.\n\nA `payGrade` has time based values dictating the wage for a given period. These values can be acquired by performing another metadata request `../providers/employers/conceptemployees/metadata/payscale/{payScaleKey}/paygrade/{payGradeKey}`.\n\n\n__NonPayrollAdministrations__ For nonPayrollAdministrations the equivalent MetaData-endpoints are also available as described above. However NO specific defaults endpoint is available for the nonPayrollAdministration.\n',
    })
    .input(z.object({ conceptEmployeeId: z.uuid() })),
  deleteProvidersEmployersConceptemployeesConceptEmployeeId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}',
      tags: ['Concept employee'],
      summary: 'Delete a concept employee',
      description:
        '__Activity name :__ DeleteConceptEmployeeByConceptEmployeeId\n\nDelete a concept employee\n',
    })
    .input(z.object({ conceptEmployeeId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  postProvidersEmployersConceptemployeesConceptEmployeeIdAssessmentInitiate: oc
    .route({
      method: 'POST',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/assessment/initiate',
      tags: ['Assessment'],
      summary: 'Initiate assessment',
      description:
        '__Activity name :__ PostInitiateAssessmentByConceptEmployeeId\n\n__Metadata:__ No metadata available. No defaults available.\n\n\nInitiate the proces to perform an assessment for a concept employee.\n',
      successStatus: 202,
      successDescription: 'Initiated',
    })
    .input(z.object({ conceptEmployeeId: z.uuid() })),
  getProvidersEmployersConceptemployeesConceptEmployeeIdCitizenservicenumber: oc
    .route({
      method: 'GET',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/citizenservicenumber',
      tags: ['Concept employee'],
      summary: 'Citizen service number of a concept employee',
      description:
        '__Activity name :__ GetCitizenServiceNumberByConceptEmployeeId\n\nGet the citizen service number (BSN) of a concept employee.  BSN is separately authorized in Loket and is therefore designed to have its own activities.  \n',
    })
    .input(z.object({ conceptEmployeeId: z.uuid() })),
  putProvidersEmployersConceptemployeesConceptEmployeeIdCitizenservicenumber: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/citizenservicenumber',
      tags: ['Concept employee'],
      summary: 'Update the citizen service number of a concept employee',
      description:
        '__Activity name :__ PutCitizenServiceNumberByConceptEmployeeId\n\nUpdate the citizen service number (BSN) of a concept employee BSN is separately authorized in Loket and is therefore designed to have its own activities.\n',
    })
    .input(z.object({ conceptEmployeeId: z.uuid() })),
  patchProvidersEmployersConceptemployeesConceptEmployeeIdConvertToEmployee: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/convertToEmployee',
      tags: ['Concept employee'],
      summary: 'Convert a concept employee to an employee',
      description:
        '__Activity name :__ PatchConvertToEmployeeByConceptEmployeeId\n\nThis endpoint "converts" the conceptEmployee to an actual employee in Loket. This means creating a number of records including Employee, Employment, WorkingHours, Wage etc. If the promotion is succesful the concept employee record will be deleted.\n\nThe GUID of the conceptEmployee will be copied over to the GUID of the newly created Employee.\n\nBefore performing these steps, quite a number of validations are performed to ensure that the provided information can be used to create a functionally valid employee.\n\n\nIf the employeeNumber is empty then this will be set automatically for the employee. (i.e. highest available number +1)\n\n__Additional functionality :__\n* It is possible to call an alternative functionality closely related to this functionality. This additional functionality will perform the validation ONLY, and it will NOT convert the conceptEmployee to an actual employee even when all validation rules are successful. Other than not performing the actual step of converting the employee the endpoint will behave identically to the actual endpoint.\n* This functionality can be applied by setting the optional X-ValidateOnly header to true\n',
    })
    .input(z.object({ conceptEmployeeId: z.uuid() })),
  getProvidersEmployersConceptemployeesConceptEmployeeIdDocuments: oc
    .route({
      method: 'GET',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/documents',
      tags: ['Concept employee dossier'],
      summary: 'Get a list of concept employee dossier documents',
      description:
        "__Activity name :__ GetDocumentsByConceptEmployeeId\n\nGet a list of documents within the concept employee's dossier (werknemerdossier). Via Qwoater.\n",
    })
    .input(
      z.object({
        conceptEmployeeId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersConceptemployeesConceptEmployeeIdDocuments: oc
    .route({
      method: 'POST',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/documents',
      tags: ['Concept employee dossier'],
      summary: 'Upload a document to the concept employee dossier',
      description:
        "__Activity name :__ PostDocumentByConceptEmployeeId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\nUpload a document within the concept employee's dossier (werknemerdossier). Via Qwoater.\n",
    })
    .input(z.object({ conceptEmployeeId: z.uuid() })),
  getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/documents/{documentId}',
      tags: ['Concept employee dossier'],
      summary: 'Download concept employee dossier document',
      description:
        '__Activity name :__ GetDocumentByConceptEmployeeIdAndDocumentId\n\nDownload the file of a given concept employee dossier entry. Via Qwoater.\n',
      successDescription:
        'OK. Output type may be of any extension type that is supported by Qwoater.',
    })
    .input(z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
  putProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/documents/{documentId}',
      tags: ['Concept employee dossier'],
      summary: 'Edit the details of an concept employee dossier document',
      description:
        '__Activity name:__ PutDocumentByConceptEmployeeIdAndDocumentId\n\nEdit the details for a document in the concept employee dossier\n',
    })
    .input(z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
  deleteProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/documents/{documentId}',
      tags: ['Concept employee dossier'],
      summary: 'Delete a document in the concept employee dossier',
      description:
        '__Activity name:__ DeleteDocumentByConceptEmployeeIdAndDocumentId\n\nDelete a document in the concept employee dossier\n',
    })
    .input(z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdAudittrail: oc
    .route({
      method: 'GET',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/documents/{documentId}/audittrail',
      tags: ['Concept employee dossier'],
      summary: 'Get audittrail for the document in the concept employee dossier',
      description:
        '__Activity name :__ GetAuditTrailByConceptEmployeeIdAndDocumentId\n\nGet audittrail for the document in the concept employee dossier.\n',
    })
    .input(
      z.object({
        documentId: z.string(),
        conceptEmployeeId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdSignature: oc
    .route({
      method: 'GET',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/documents/{documentId}/signature',
      tags: ['Sign document'],
      summary: 'Signature details - Conceptemployee',
      description:
        '__Activity name :__ GetSignatureByConceptEmployeeIdAndDocumentId\n\n__Metadata:__ No metadata available.\n\nRetrieve the status of the signing.\n',
    })
    .input(z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
  deleteProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdSignature: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/documents/{documentId}/signature',
      tags: ['Sign document'],
      summary: 'Delete signature - Conceptemployee',
      description:
        '__Activity name :__ DeleteSignatureByConceptEmployeeIdAndDocumentId\n\n__Metadata:__ No metadata available.\n\nDelete the proces to sign a document for an Conceptemployee.\n',
      successDescription: 'OK.',
    })
    .input(z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
  postProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdSignatureInitiate: oc
    .route({
      method: 'POST',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/documents/{documentId}/signature/initiate',
      tags: ['Sign document'],
      summary: 'Initiate signature - Conceptemployee',
      description:
        '__Activity name :__ PostInitiateSignatureByConceptEmployeeIdAndDocumentId\n\n__Metadata:__ No metadata available. Defaults are available by adding /defaults to the path.\n\nInitiate the proces to sign a document for an employment by one or more signers.\n',
      successDescription: 'Initiated',
    })
    .input(z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
  getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdSignatureReport: oc
    .route({
      method: 'GET',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/documents/{documentId}/signature/report',
      tags: ['Sign document'],
      summary: 'Retrieve the report of the signing - Conceptemployee',
      description:
        '__Activity name :__ GetSignatureReportByConceptEmployeeIdAndDocumentId\n\n__Metadata:__ No metadata available.\n\nReport of the signature.\n',
      successDescription: 'OK.',
    })
    .input(z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
  postProvidersEmployersConceptemployeesConceptEmployeeIdDocumenttemplatesDocumentIdGeneratedocument:
    oc
      .route({
        method: 'POST',
        path: '/providers/employers/conceptemployees/{conceptEmployeeId}/documenttemplates/{documentId}/generatedocument',
        tags: ['Generate document'],
        summary: 'Generate a document for an concept employee',
        description:
          '__Activity name :__ PostGenerateDocumentByConceptEmployeeIdAndDocumentId\n\n__Metadata:__ Available templates can be acquired(GET) at Employer level(/v2/providers/employers/{conceptEmployeeId}/documenttemplates/generatedocument/metadata).\n\nGenerate a document for an concept employee and store it in the employment dossier.  Via Qwoater.\n',
        successDescription: 'OK. Document is generated and stored.',
      })
      .input(z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
  postProvidersEmployersConceptemployeesConceptEmployeeIdDocumenttemplatesDocumentIdGeneratedocumentPreview:
    oc
      .route({
        method: 'POST',
        path: '/providers/employers/conceptemployees/{conceptEmployeeId}/documenttemplates/{documentId}/generatedocument/preview',
        tags: ['Generate document'],
        summary: 'Generate a document for an concept employee - preview',
        description:
          '__Activity name :__ PostGenerateDocumentPreviewByConceptEmployeeIdAndDocumentId\n\n__Metadata:__ Available templates can be acquired(GET) at Employer level(/v2/providers/employers/{employerId}/documenttemplates/generatedocument/metadata).\n\nGenerate a document for an concept employee and receive a preview. Via Qwoater.\n',
        successDescription: 'OK.',
      })
      .input(z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() })),
  getProvidersEmployersConceptemployeesConceptEmployeeIdDossier: oc
    .route({
      method: 'GET',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/dossier"',
      tags: ['Concept employee dossier'],
      summary: 'Document count',
      description:
        '__Activity name :__ GetDocumentCountByConceptEmployeeId\n\nGet a count of the number of documents in the dossier. Via Qwoater.\n',
    })
    .input(z.object({ conceptEmployeeId: z.uuid() })),
  deleteProvidersEmployersConceptemployeesConceptEmployeeIdDossier: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/dossier"',
      tags: ['Concept employee dossier'],
      summary: 'Delete the complete concept employee dossier',
      description:
        '__Activity name:__ DeleteDossierByConceptEmployeeId\n\nDelete a complete dossier, with all documents in it, for the concept employee\n',
    })
    .input(z.object({ conceptEmployeeId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  postProvidersEmployersConceptemployeesConceptEmployeeIdPreboardingtrajectory: oc
    .route({
      method: 'POST',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/preboardingtrajectory',
      tags: ['Preboarding trajectory'],
      summary: 'Add a preboarding trajectory',
      description: '__Activity name :__ PostPreboardingTrajectoryByConceptEmployeeId\n',
      successStatus: 201,
    })
    .input(z.object({ conceptEmployeeId: z.uuid() })),
  patchProvidersEmployersConceptemployeesConceptEmployeeIdPreboardingtrajectory: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/preboardingtrajectory',
      tags: ['Preboarding trajectory'],
      summary: 'Change status of a preboarding trajectory',
      description: '__Activity name :__ PatchPreboardingTrajectoryByConceptEmployeeId\n',
      successDescription: 'Ok',
    })
    .input(z.object({ conceptEmployeeId: z.uuid() })),
  getProvidersEmployersConceptemployeesConceptEmployeeIdSelfservice: oc
    .route({
      method: 'GET',
      path: '/providers/employers/conceptemployees/{conceptEmployeeId}/selfservice',
      tags: ['Concept employee self service'],
      summary: 'Details of a Concept employee self service portal status',
      description:
        '__Activity name :__ GetConceptEmployeeSelfServiceByConceptEmployeeId\n\nGet the details of a Concept employee with regards to ESS access\n',
    })
    .input(
      z.object({
        conceptEmployeeId: z.string(),
        employeeId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersContractcodesContractCodeId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/contractcodes/{contractCodeId}',
      tags: ['Contract code'],
      summary: 'Details of a contract code',
      description:
        '__Activity name :__ GetContractCodeByContractCodeId\n\n\nGet the details of a contract code\n',
    })
    .input(
      z.object({
        contractCodeId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersContractcodesContractCodeId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/contractcodes/{contractCodeId}',
      tags: ['Contract code'],
      summary: 'Edit a contract code record',
      description: '__Activity name :__ PutContractCodeByContractCodeId\n',
    })
    .input(z.object({ contractCodeId: z.uuid() })),
  deleteProvidersEmployersContractcodesContractCodeId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/contractcodes/{contractCodeId}',
      tags: ['Contract code'],
      summary: 'Delete a contract code record',
      description:
        '__Activity name :__ DeleteContractCodeByContractCodeId\n\n\nDelete an existing contract code record\n',
    })
    .input(z.object({ contractCodeId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersCustomfieldsCustomFieldId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/customfields/{customFieldId}',
      tags: ['Custom field'],
      summary: 'Details of a custom field',
      description:
        '__Activity name :__ GetCustomFieldByCustomFieldId\n\nGet the details of a custom field\n',
    })
    .input(
      z.object({
        customFieldId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersCustomfieldsCustomFieldId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/customfields/{customFieldId}',
      tags: ['Custom field'],
      summary: 'Edit a custom field record',
      description: '__Activity name :__ PutCustomFieldByCustomFieldId\n',
    })
    .input(z.object({ customFieldId: z.uuid() })),
  deleteProvidersEmployersCustomfieldsCustomFieldId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/customfields/{customFieldId}',
      tags: ['Custom field'],
      summary: 'Delete a custom field record',
      description:
        '__Activity name :__ DeleteCustomFieldByCustomFieldId\n\nDelete an existing custom field record\n',
    })
    .input(z.object({ customFieldId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersCustomholidaysCustomHolidayId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/customholidays/{customHolidayId}',
      tags: ['Custom holiday'],
      summary: 'Details of a custom holiday',
      description:
        '__Activity name :__ GetCustomHolidayByCustomHolidayId\n\nGet the details of a custom holiday\n',
    })
    .input(
      z.object({
        customHolidayId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersCustomholidaysCustomHolidayId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/customholidays/{customHolidayId}',
      tags: ['Custom holiday'],
      summary: 'Edit a custom holiday record',
      description: '__Activity name :__ PutCustomHolidayByCustomHolidayId\n',
    })
    .input(z.object({ customHolidayId: z.uuid() })),
  deleteProvidersEmployersCustomholidaysCustomHolidayId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/customholidays/{customHolidayId}',
      tags: ['Custom holiday'],
      summary: 'Delete a custom holiday record',
      description:
        '__Activity name :__ DeleteCustomHolidayByCustomHolidayId\n\nDelete an existing custom holiday record\n',
    })
    .input(z.object({ customHolidayId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersDepartmentsDepartmentId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/departments/{departmentId}',
      tags: ['Departments'],
      summary: 'Details of a department',
      description:
        '__Activity name:__ GetDepartmentByDepartmentId\n\nGet the details of department\n',
    })
    .input(z.object({ departmentId: z.uuid() })),
  putProvidersEmployersDepartmentsDepartmentId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/departments/{departmentId}',
      tags: ['Departments'],
      summary: 'Edit the details of a department',
      description:
        "__Activity name:__ PutDepartmentByDepartmentId\n\nEdit the details for a department\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n",
    })
    .input(z.object({ departmentId: z.uuid() })),
  getProvidersEmployersEducationfurtherindicationsEducationFurtherIndicationId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/educationfurtherindications/{educationFurtherIndicationId}',
      tags: ['Education further indication'],
      summary: 'Details of an education further indication',
      description:
        '__Activity name :__ GetEducationFurtherIndicationByEducationFurtherIndicationId\n\nGet the details of an education further indication\n',
    })
    .input(
      z.object({
        educationFurtherIndicationId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEducationfurtherindicationsEducationFurtherIndicationId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/educationfurtherindications/{educationFurtherIndicationId}',
      tags: ['Education further indication'],
      summary: 'Edit an education further indication record',
      description:
        '__Activity name :__ PutEducationFurtherIndicationByEducationFurtherIndicationId\n',
    })
    .input(z.object({ educationFurtherIndicationId: z.uuid() })),
  deleteProvidersEmployersEducationfurtherindicationsEducationFurtherIndicationId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/educationfurtherindications/{educationFurtherIndicationId}',
      tags: ['Education further indication'],
      summary: 'Delete an education further indication record',
      description:
        '__Activity name :__ DeleteEducationFurtherIndicationByEducationFurtherIndicationId\n\nDelete an existing education further indication record\n',
    })
    .input(z.object({ educationFurtherIndicationId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEducationtypesEducationTypeId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/educationtypes/{educationTypeId}',
      tags: ['Education type'],
      summary: 'Details of an education type',
      description:
        '__Activity name :__ GetEducationTypeByEducationTypeId\n\nGet the details of an education type\n',
    })
    .input(
      z.object({
        educationTypeId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEducationtypesEducationTypeId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/educationtypes/{educationTypeId}',
      tags: ['Education type'],
      summary: 'Edit an education type record',
      description: '__Activity name :__ PutEducationTypeByEducationTypeId\n',
    })
    .input(z.object({ educationTypeId: z.uuid() })),
  deleteProvidersEmployersEducationtypesEducationTypeId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/educationtypes/{educationTypeId}',
      tags: ['Education type'],
      summary: 'Delete an education type record',
      description:
        '__Activity name :__ DeleteEducationTypeByEducationTypeId\n\nDelete an existing education type record\n',
    })
    .input(z.object({ educationTypeId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  deleteProvidersEmployersEmailidentitiesEmailIdentityId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/emailidentities/{emailIdentityId}',
      tags: ['Email Identities'],
      summary: 'Delete an EmailIdentity for an employer',
      description:
        "__Activity name:__ DeleteEmailIdentityByEmailIdentityId\n    \n\nDelete an EmailIdentity for an employer. An EmailIdentity can only be deleted when it's not used in an emailTemplate.\n",
    })
    .input(z.object({ emailIdentityId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  postProvidersEmployersEmailidentitiesEmailIdentityIdSendtestemail: oc
    .route({
      method: 'POST',
      path: '/providers/employers/emailidentities/{emailIdentityId}/sendtestemail',
      tags: ['Email Identities'],
      summary: 'Employer emailIdentity test email',
      description:
        '__Activity name:__ PostSendEmployerTestemailByEmailIdentityId\n    \n\nSend an email to test the email identity configuration. \n',
      successStatus: 201,
      successDescription: 'OK. The test email has been sent.',
    })
    .input(z.object({ emailIdentityId: z.uuid() })),
  getProvidersEmployersEmployeesAbsencesAbsencecontactHistoryAbsencecontactHistoryId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/absences/absencecontactHistory/{absencecontactHistoryId}',
      tags: ['Contact history'],
      summary: 'Details of a contact history',
      description:
        '__Activity name :__ GetAbsenceContactHistoryByAbsenceContactHistoryId\n\nGet the details of a contact \n',
    })
    .input(z.object({ absencecontactHistoryId: z.uuid() })),
  putProvidersEmployersEmployeesAbsencesAbsencecontactHistoryAbsencecontactHistoryId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/absences/absencecontactHistory/{absencecontactHistoryId}',
      tags: ['Contact history'],
      summary: 'Edit the details of a contact history',
      description:
        "__Activity name :__ PutAbsenceContactHistoryByAbsenceContactHistoryId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the details of a contact history\n",
    })
    .input(z.object({ absencecontactHistoryId: z.uuid() })),
  deleteProvidersEmployersEmployeesAbsencesAbsencecontactHistoryAbsencecontactHistoryId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/absences/absencecontactHistory/{absencecontactHistoryId}',
      tags: ['Contact history'],
      summary: 'Delete a specific record',
      description:
        '__Activity name :__ DeleteAbsenceContactHistoryByAbsenceContactHistoryId\n\nDelete an existing record from the contact history\n',
    })
    .input(z.object({ absencecontactHistoryId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesAbsencesAbsenceprogressAbsenceProgressId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/absences/absenceprogress/{absenceProgressId}',
      tags: ['Absence Progress'],
      summary: 'Details of an Absence Progress',
      description:
        '__Activity name :__ GetAbsenceProgressByAbsenceProgressId\n\nGet the details of an Absence Progress        \n',
    })
    .input(z.object({ absenceProgressId: z.uuid() })),
  putProvidersEmployersEmployeesAbsencesAbsenceprogressAbsenceProgressId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/absences/absenceprogress/{absenceProgressId}',
      tags: ['Absence Progress'],
      summary: 'Edit the details of an absence progress',
      description:
        "__Activity name :__ PutAbsenceProgressByAbsenceProgressId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the details of an absence progress\n",
    })
    .input(z.object({ absenceProgressId: z.uuid() })),
  deleteProvidersEmployersEmployeesAbsencesAbsenceprogressAbsenceProgressId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/absences/absenceprogress/{absenceProgressId}',
      tags: ['Absence Progress'],
      summary: 'Delete a specific Absence Progress record',
      description:
        '__Activity name :__ DeleteAbsenceProgressByAbsenceProgressId\n\nDelete an existing Absence Progress (for an employee). There always has to remain one record of absence progress for an absence. This last record is removed when the absence is deleted.\n',
    })
    .input(z.object({ absenceProgressId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesAbsencesAbsenceId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/absences/{absenceId}',
      tags: ['Absence'],
      summary: 'Details of an Absence',
      description:
        '__Activity name :__ GetAbsenceByAbsenceId\n\nGet the details of an Absence        \n',
    })
    .input(z.object({ absenceId: z.uuid() })),
  putProvidersEmployersEmployeesAbsencesAbsenceId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/absences/{absenceId}',
      tags: ['Absence'],
      summary: 'Edit the details of a Absence',
      description:
        "__Activity name :__ PutAbsenceByAbsenceId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the details of am Absence\n",
    })
    .input(z.object({ absenceId: z.uuid() })),
  deleteProvidersEmployersEmployeesAbsencesAbsenceId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/absences/{absenceId}',
      tags: ['Absence'],
      summary: 'Delete a specific absence record',
      description:
        '__Activity name :__ DeleteAbsenceByAbsenceId\n\nDelete an existing absence (for an employee). If succesfull, this function also deletes the underlying absence progress records\n',
    })
    .input(z.object({ absenceId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesAbsencesAbsenceIdAbsencecontactHistory: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/absences/{absenceId}/absencecontactHistory',
      tags: ['Contact history'],
      summary: 'Contact history for an absence',
      description:
        '__Activity name :__ GetAbsenceContactHistoryByAbsenceId\n\nGet the contacts history for a specific absence (verzuimmelding).\n',
    })
    .input(
      z.object({
        absenceId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesAbsencesAbsenceIdAbsencecontactHistory: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/absences/{absenceId}/absencecontactHistory',
      tags: ['Contact history'],
      summary: 'Create a contact history for an Absence',
      description:
        "__Activity name :__ PostAbsenceContactHistoryByAbsenceId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL. \n",
      successStatus: 201,
    })
    .input(z.object({ absenceId: z.uuid() })),
  getProvidersEmployersEmployeesAbsencesAbsenceIdAbsenceprogress: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/absences/{absenceId}/absenceprogress',
      tags: ['Absence Progress'],
      summary: 'List of absence progress for an absence',
      description:
        '__Activity name :__ GetAbsenceProgressByAbsenceId\n\nGet a list of absence progress (verzuimverloop) for a specific absence (verzuimmelding).\n',
    })
    .input(
      z.object({
        absenceId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesAbsencesAbsenceIdAbsenceprogress: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/absences/{absenceId}/absenceprogress',
      tags: ['Absence Progress'],
      summary: 'Create an Absence Progress for an Absence',
      description:
        "__Activity name :__ PostAbsenceProgressByAbsenceId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL. \n\nAdd an Absence Progress (=Ziekteverloop) for an employee. As is common with closed chain entities, the endDate of the previous record will be filled depending on the startDate of the new one.\n\nPractically this means that a full recovery notification has been performed. \n",
      successStatus: 201,
    })
    .input(z.object({ absenceId: z.uuid() })),
  patchProvidersEmployersEmployeesAbsencesAbsenceIdCloseabsence: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/employees/absences/{absenceId}/closeabsence',
      tags: ['Absence'],
      summary: 'Close an absence',
      description:
        '__Activity name :__ PatchCloseAbsenceByAbsenceId\n\nA succesfull call to this endpoint will close the absence and the underlying absence progress (with an empty endDate). \n',
    })
    .input(z.object({ absenceId: z.uuid() })),
  patchProvidersEmployersEmployeesAbsencesAbsenceIdReopenabsence: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/employees/absences/{absenceId}/reopenabsence',
      tags: ['Absence'],
      summary: 'Reopen an absence',
      description:
        '__Activity name :__ PatchReopenAbsenceByAbsenceId\n\nWhen performing a succesfull call to this endpoint, then the absence and the underlying absence progress will we reopend.\nBoth `endOfAbsenceDate` and `endOfAbsenceReason` will be set to null\n',
    })
    .input(z.object({ absenceId: z.uuid() })),
  getProvidersEmployersEmployeesChildrenChildId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/children/{childId}',
      tags: ['Child'],
      summary: 'Details of a child',
      description: '__Activity name :__ GetChildByChildId\n\nGet the details of a child        \n',
    })
    .input(z.object({ childId: z.uuid() })),
  putProvidersEmployersEmployeesChildrenChildId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/children/{childId}',
      tags: ['Child'],
      summary: 'Edit the details of a child',
      description:
        "__Activity name :__ PutChildByChildId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the details of a child\n",
    })
    .input(z.object({ childId: z.uuid() })),
  deleteProvidersEmployersEmployeesChildrenChildId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/children/{childId}',
      tags: ['Child'],
      summary: 'Delete a specific child record',
      description:
        '__Activity name :__ DeleteChildByChildId\n\nDelete an existing child (for an employee)\n',
    })
    .input(z.object({ childId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesContactsContactId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/contacts/{contactId}',
      tags: ['Contact'],
      summary: 'Details of a single contact',
      description:
        '__Activity name :__ GetContactByContactId  \n\nGet the details of a single contact\n',
    })
    .input(z.object({ contactId: z.uuid() })),
  putProvidersEmployersEmployeesContactsContactId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/contacts/{contactId}',
      tags: ['Contact'],
      summary: 'Edit a contact',
      description:
        "__Activity name :__ PutContactByContactId  \n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the details of a contact\n",
    })
    .input(z.object({ contactId: z.uuid() })),
  deleteProvidersEmployersEmployeesContactsContactId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/contacts/{contactId}',
      tags: ['Contact'],
      summary: 'Delete a specific contact',
      description:
        '__Activity name :__ DeleteContactByContactId\n\nDelete an existing Contact (for an employee)\n',
    })
    .input(z.object({ contactId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesCustomfieldsEmployeeCustomFieldId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/customfields/{employeeCustomFieldId}',
      tags: ['Employee custom field'],
      summary: 'Details of an employee custom field',
      description:
        '__Activity name :__ GetEmployeeCustomFieldByEmployeeCustomFieldId\n\nGet the details of a custom field\n',
    })
    .input(
      z.object({
        employeeCustomFieldId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployeesCustomfieldsEmployeeCustomFieldId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/customfields/{employeeCustomFieldId}',
      tags: ['Employee custom field'],
      summary: 'Edit an employee custom field record',
      description:
        '__Activity name :__ PutEmployeeCustomFieldByEmployeeCustomFieldId\n\n__Metadata :__ No metadata available for this endpoint\n',
    })
    .input(z.object({ employeeCustomFieldId: z.uuid() })),
  deleteProvidersEmployersEmployeesCustomfieldsEmployeeCustomFieldId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/customfields/{employeeCustomFieldId}',
      tags: ['Employee custom field'],
      summary: 'Delete an employee custom field record',
      description:
        '__Activity name :__ DeleteEmployeeCustomFieldByEmployeeCustomFieldId\n\nDelete an existing custom field record\n',
    })
    .input(z.object({ employeeCustomFieldId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEducationsEmployeeEducationId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/educations/{employeeEducationId}',
      tags: ['Education'],
      summary: 'Details of a single education',
      description:
        '__Activity name :__ GetEducationByEducationId  \n\nGet the details of a single education\n',
    })
    .input(z.object({ employeeEducationId: z.uuid() })),
  putProvidersEmployersEmployeesEducationsEmployeeEducationId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/educations/{employeeEducationId}',
      tags: ['Education'],
      summary: 'Edit a Education',
      description:
        "__Activity name :__ PutEducationByEducationId  \n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the details of a education\n",
    })
    .input(z.object({ employeeEducationId: z.uuid() })),
  deleteProvidersEmployersEmployeesEducationsEmployeeEducationId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/educations/{employeeEducationId}',
      tags: ['Education'],
      summary: 'Delete a specific education',
      description:
        '__Activity name :__ DeleteEducationByEducationId\n\nDelete an existing Education (for an employee)\n',
    })
    .input(z.object({ employeeEducationId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  patchProvidersEmployersEmployeesEmploymentsWageProposals: oc.route({
    method: 'PATCH',
    path: '/providers/employers/employees/employments/WageProposals',
    tags: ['Wage proposal'],
    summary: 'Accept or reject wage proposals',
    description:
      '__Activity name :__ PatchWageProposalsByWageProposalId\n\nAccept or reject wage proposals\n',
  }),
  getProvidersEmployersEmployeesEmploymentsAbpfundsAbpFundId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/abpfunds/{abpFundId}',
      tags: ['Abp funds'],
      summary: 'Details of an abp fund',
      description: '__Activity name :__ GetAbpFundByAbpFundId\n\nGet the details of an abp fund\n',
    })
    .input(
      z.object({
        abpFundId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployeesEmploymentsAbpfundsAbpFundId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/abpfunds/{abpFundId}',
      tags: ['Abp funds'],
      summary: 'Edit a abp fund record',
      description:
        '__Activity name :__ PutAbpFundByAbpFundId\n\n__Metadata :__ Possible options for fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the PUT URL.\n',
    })
    .input(z.object({ abpFundId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsAbpfundsAbpFundId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/abpfunds/{abpFundId}',
      tags: ['Abp funds'],
      summary: 'Delete a specific abp fund record',
      description:
        '__Activity name :__ DeleteAbpFundByAbpFundId\n\nDelete an existing abp fund record.\n',
    })
    .input(z.object({ abpFundId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsAttachmentsofearningsAttachmentOfEarningsId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/attachmentsofearnings/{attachmentOfEarningsId}',
      tags: ['Attachment of earnings'],
      summary: 'Get the details of an attachment of earnings record',
      description:
        '__Activity name :__ GetAttachmentOfEarningsByAttachmentOfEarningsId\n\nGet the details of an attachment of earnings record\n',
    })
    .input(z.object({ attachmentOfEarningsId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsAttachmentsofearningsAttachmentOfEarningsId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/attachmentsofearnings/{attachmentOfEarningsId}',
      tags: ['Attachment of earnings'],
      summary: 'Edit the details of an attachment of earnings record',
      description:
        "__Activity name :__ PutAttachmentOfEarningsByAttachmentOfEarningsId\n\nUpdate the details of a single attachment of earnings record\n\n__Metadata :__ Possible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n",
    })
    .input(z.object({ attachmentOfEarningsId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsAttachmentsofearningsAttachmentOfEarningsId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/attachmentsofearnings/{attachmentOfEarningsId}',
      tags: ['Attachment of earnings'],
      summary: 'Delete an attachment of earnings record',
      description:
        '__Activity name :__ DeleteAttachmentOfEarningsByAttachmentOfEarningsId\n\nDelete an existing attachment of earnings record\n',
    })
    .input(z.object({ attachmentOfEarningsId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsBasesforcalculationBaseforcalculationId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/basesforcalculation/{baseforcalculationId}',
      tags: ['Base for calculation'],
      summary: 'Details of an base for employment fund calculations',
      description:
        '__Activity name :__ GetBaseForCalculationByBaseForCalculationId\n\nGet the details of a base for employment fund calculations.\n',
    })
    .input(
      z.object({
        baseforcalculationId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployeesEmploymentsBasesforcalculationBaseforcalculationId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/basesforcalculation/{baseforcalculationId}',
      tags: ['Base for calculation'],
      summary: 'Change the properties of a base for calculation',
      description:
        "__Activity name :__ PutBaseForCalculationByBaseForCalculationId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the properties of a base for calculation\n",
    })
    .input(z.object({ baseforcalculationId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsBasesforcalculationBaseforcalculationId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/basesforcalculation/{baseforcalculationId}',
      tags: ['Base for calculation'],
      summary: 'Delete a specific record',
      description:
        '__Activity name :__ DeleteBaseForCalculationByBaseForCalculationId\n\nDelete an existing base for calculation\n',
    })
    .input(z.object({ baseforcalculationId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsBasesforemploymentfundcalculationBaseforemploymentfundcalculationId:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/employees/employments/basesforemploymentfundcalculation/{baseforemploymentfundcalculationId}',
        tags: ['Base for employment fund calculation'],
        summary: 'Details of an base for employment fund calculations',
        description:
          '__Activity name :__ GetBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationId\n\nGet the details of a base for employment fund calculations.\n',
      })
      .input(
        z.object({
          baseforemploymentfundcalculationId: z.uuid(),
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
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .default(1)
            .meta({ examples: [2] })
            .exactOptional(),
          pageSize: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .default(250)
            .meta({ examples: [20] })
            .exactOptional(),
        }),
      ),
  putProvidersEmployersEmployeesEmploymentsBasesforemploymentfundcalculationBaseforemploymentfundcalculationId:
    oc
      .route({
        method: 'PUT',
        path: '/providers/employers/employees/employments/basesforemploymentfundcalculation/{baseforemploymentfundcalculationId}',
        tags: ['Base for employment fund calculation'],
        summary: 'Change the properties of a base for employment fund calculation',
        description:
          '__Activity name :__ PutBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationId\n\n__Metadata :__ Possible options for fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the properties of a base for employment calculation\n',
      })
      .input(z.object({ baseforemploymentfundcalculationId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsBasesforemploymentfundcalculationBaseforemploymentfundcalculationId:
    oc
      .route({
        method: 'DELETE',
        path: '/providers/employers/employees/employments/basesforemploymentfundcalculation/{baseforemploymentfundcalculationId}',
        tags: ['Base for employment fund calculation'],
        summary: 'Delete a specific record',
        description:
          '__Activity name :__ DeleteBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationId\n\nDelete an existing base for employment fund calculation\n',
      })
      .input(z.object({ baseforemploymentfundcalculationId: z.uuid() }))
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
                        .meta({
                          description: 'Describes the message',
                          examples: ['Invalid value for <field>'],
                        })
                        .exactOptional(),
                      id: z
                        .uuid()
                        .nullable()
                        .meta({
                          description:
                            'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                          examples: ['BrokenBusinessRule'],
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'a broken business rule indacateds that the given payload is not valide',
              }),
          ),
          z.object({ content: z.object({}).exactOptional() }),
        ),
      ),
  getProvidersEmployersEmployeesEmploymentsBenefitsAndDeductionsBenefitsanddeductionsId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/benefitsAndDeductions/{benefitsanddeductionsId}',
      tags: ['Benefits and deductions'],
      summary: 'Detail of a benefit or deduction record',
      description:
        '__Activity name :__ GetBenefitsAndDeductionsBybenefitsAndDeductionsId\n\nGet a benefit or deduction for the employment\n',
    })
    .input(z.object({ benefitsanddeductionsId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsBenefitsAndDeductionsBenefitsanddeductionsId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/benefitsAndDeductions/{benefitsanddeductionsId}',
      tags: ['Benefits and deductions'],
      summary: 'Edit the details of a benefit or deduction record',
      description:
        "__Activity name :__ PutBenefitsAndDeductionsByBenefitsAndDeductionsId\n\nUpdate a benefit or deduction for the employment\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n",
    })
    .input(z.object({ benefitsanddeductionsId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsBenefitsAndDeductionsBenefitsanddeductionsId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/benefitsAndDeductions/{benefitsanddeductionsId}',
      tags: ['Benefits and deductions'],
      summary: 'Delete a specific benefit or deduction record',
      description:
        '__Activity name :__ DeleteBenefitsAndDeductionsByBenefitsAndDeductionsId\n\nDelete a benefit or deduction for the employment\n',
    })
    .input(z.object({ benefitsanddeductionsId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsBenefitsinkindBenefitInKindId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/benefitsinkind/{benefitInKindId}',
      tags: ['Benefit in kind'],
      summary: 'Details of an benefit in kind',
      description:
        '__Activity name :__ GetBenefitInKindByBenefitInKindId\n\nGet the details of a benefit in kind\n',
    })
    .input(
      z.object({
        benefitInKindId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployeesEmploymentsBenefitsinkindBenefitInKindId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/benefitsinkind/{benefitInKindId}',
      tags: ['Benefit in kind'],
      summary: 'Edit a benefit in kind record',
      description:
        "__Activity name :__ PutBenefitInKindByBenefitInKindId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding ` / metadata ` to the PUT URL.\n",
    })
    .input(z.object({ benefitInKindId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsBenefitsinkindBenefitInKindId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/benefitsinkind/{benefitInKindId}',
      tags: ['Benefit in kind'],
      summary: 'Delete a benefit in kind record',
      description:
        '__Activity name :__ DeleteBenefitInKindByBenefitInKindId\n\nDelete an existing benefit in kind record\n',
    })
    .input(z.object({ benefitInKindId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsCompanycarsCompanyCarId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/companycars/{companyCarId}',
      tags: ['Company car'],
      summary: 'Details of a company car record',
      description:
        '__Activity name:__ GetCompanyCarByCompanyCarId\n\n\n Get the details of a company car \n\n\nPlease note this resource is related for the registration of the company car for HRM purposes. This resource is NOT related to the registration of the fiscal company car(s) which is used in salary calculations.\n',
    })
    .input(z.object({ companyCarId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsCompanycarsCompanyCarId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/companycars/{companyCarId}',
      tags: ['Company car'],
      summary: 'Edit the details of a company car record',
      description:
        "__Activity name:__ PutCompanyCarByCompanyCarId\n\n\n Edit the details for a company car record.\n\n\nPlease note this resource is related for the registration of the company car for HRM purposes. This resource is NOT related to the registration of the fiscal company car(s) which is used in salary calculations.\n\n\n __Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
    })
    .input(z.object({ companyCarId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsCompanycarsCompanyCarId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/companycars/{companyCarId}',
      tags: ['Company car'],
      summary: 'Delete a specific company car record',
      description:
        '__Activity name:__ DeleteCompanyCarByCompanyCarId\n\nDelete a company car record for the employment\n\nPlease note this resource is related for the registration of the company car for HRM purposes. This resource is NOT related to the registration of the fiscal company car(s) which is used in salary calculations.\n',
    })
    .input(z.object({ companyCarId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsCostperhourCostperhourId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/costperhour/{costperhourId}',
      tags: ['Cost per hour'],
      summary: 'Details of cost per hour',
      description:
        '__Activity name :__ GetCostPerHourByCostPerHourId\n\nGet the details of a cost per hour record\n',
    })
    .input(z.object({ costperhourId: z.string(), costPerHourId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsCostperhourCostperhourId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/costperhour/{costperhourId}',
      tags: ['Cost per hour'],
      summary: 'Edit a cost per hour record',
      description:
        '__Activity name :__ PutCostperhourByCostperhourId\n\n__Metadata :__ No metadata.\n',
    })
    .input(z.object({ costperhourId: z.string(), costPerHourId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsCostperhourCostperhourId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/costperhour/{costperhourId}',
      tags: ['Cost per hour'],
      summary: 'Delete a cost per hour record',
      description:
        '__Activity name :__ DeleteCostPerHourByCostPerHourId\n\nDelete an existing cost per hour record\n',
    })
    .input(z.object({ costperhourId: z.string(), costPerHourId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsCustomfieldsEmploymentCustomFieldId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/customfields/{employmentCustomFieldId}',
      tags: ['Employment custom field'],
      summary: 'Details of an employment custom field',
      description:
        '__Activity name :__ GetEmploymentCustomFieldByEmploymentCustomFieldId\n\nGet the details of a custom field\n',
    })
    .input(
      z.object({
        employmentCustomFieldId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployeesEmploymentsCustomfieldsEmploymentCustomFieldId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/customfields/{employmentCustomFieldId}',
      tags: ['Employment custom field'],
      summary: 'Edit an employment custom field record',
      description:
        "__Activity name :__ PutEmploymentCustomFieldByEmploymentCustomFieldId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding ` / metadata ` to the PUT URL.\n",
    })
    .input(z.object({ employmentCustomFieldId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsCustomfieldsEmploymentCustomFieldId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/customfields/{employmentCustomFieldId}',
      tags: ['Employment custom field'],
      summary: 'Delete an employment custom field record',
      description:
        '__Activity name :__ DeleteEmploymentCustomFieldByEmploymentCustomFieldId\n\nDelete an existing custom field record\n',
    })
    .input(z.object({ employmentCustomFieldId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsCustomnotificationsCustomNotificationId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/customnotifications/{customNotificationId}',
      tags: ['Custom notification'],
      summary: 'Details of a custom notification',
      description:
        '__Activity name :__ GetCustomNotificationByCustomNotificationId\n\nGet the details of a custom notification\n',
    })
    .input(
      z.object({
        customNotificationId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployeesEmploymentsCustomnotificationsCustomNotificationId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/customnotifications/{customNotificationId}',
      tags: ['Custom notification'],
      summary: 'Edit a custom notification record',
      description:
        "__Activity name :__ PutCustomNotificationByCustomNotificationId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding ` / metadata ` to the PUT URL.\n",
    })
    .input(z.object({ customNotificationId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsCustomnotificationsCustomNotificationId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/customnotifications/{customNotificationId}',
      tags: ['Custom notification'],
      summary: 'Delete a custom notification record',
      description:
        '__Activity name :__ DeleteCustomNotificationByCustomNotificationId\n\nDelete an existing custom notification record\n',
    })
    .input(z.object({ customNotificationId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  patchProvidersEmployersEmployeesEmploymentsDeclarationsProcess: oc.route({
    method: 'PATCH',
    path: '/providers/employers/employees/employments/declarations/process',
    tags: ['Declarations'],
    summary: 'Process approved declarations',
    description:
      '__Activity name :__ PatchProcessDeclarationsByDeclarationId\n\nProcess approved declarations into the payrolling data.\n\nPlease check the description of the status-field in this resource to read about the workflow of declarations.\n',
  }),
  patchProvidersEmployersEmployeesEmploymentsDeclarationsReview: oc.route({
    method: 'PATCH',
    path: '/providers/employers/employees/employments/declarations/review',
    tags: ['Declarations'],
    summary: 'Review (accept or reject) open declarations',
    description:
      '__Activity name :__ PatchReviewDeclarationsByDeclarationIds\n\nReview (accept or reject) open declarations\n\nPlease check the description of the status-field in this resource to read about the workflow of declarations.\n',
  }),
  getProvidersEmployersEmployeesEmploymentsDeclarationsDeclarationId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/declarations/{declarationId}',
      tags: ['Declarations'],
      summary: 'Details of a declaration',
      description:
        '__Activity name :__ GetDeclarationsByDeclarationId\n\nGet the details of a declaration\n',
    })
    .input(
      z.object({
        declarationId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsDeclarationsDeclarationIdAttachment: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/declarations/{declarationId}/attachment',
      tags: ['Declarations attachments'],
      summary: 'Download attachment',
      description:
        '__Activity name :__ GetAttachmentByDeclarationId\n\nDownload the attachment (via Qwoater) for the given declarationId. In case no attachment is know the service will return a 404.\n',
      successDescription:
        'OK. Output type may be of any extension type that is supported by Qwoater.',
    })
    .input(z.object({ declarationId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsDeclarationsDeclarationIdAudittrail: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/declarations/{declarationId}/audittrail',
      tags: ['Declarations'],
      summary: 'Audit trail of a declaration',
      description:
        '__Activity name :__ GetDeclarationAuditTrailByDeclarationId\n\nGet the audit trail of a declaration\n',
    })
    .input(
      z.object({
        declarationId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsDeviatingawfcontributionsDeviatingAwfContributionId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/deviatingawfcontributions/{deviatingAwfContributionId}',
      tags: ['Deviating AWF Contribution'],
      summary: 'Details of a Deviating AWF contributions record',
      description:
        '__Activity name:__ GetDeviatingAwfContributionByDeviatingAwfContributionId\n\nGet the details of a Deviating AWF contributions record\n',
    })
    .input(z.object({ deviatingAwfContributionId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsDeviatingawfcontributionsDeviatingAwfContributionId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/deviatingawfcontributions/{deviatingAwfContributionId}',
      tags: ['Deviating AWF Contribution'],
      summary: 'Edit the details of a Deviating AWF contributions record',
      description:
        "__Activity name:__ PutDeviatingAwfContributionByDeviatingAwfContributionId\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding ` / metadata ` to the PUT URL.\n\nEdit the details for a Deviating AWF contribution record\n",
    })
    .input(z.object({ deviatingAwfContributionId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsDeviatingawfcontributionsDeviatingAwfContributionId:
    oc
      .route({
        method: 'DELETE',
        path: '/providers/employers/employees/employments/deviatingawfcontributions/{deviatingAwfContributionId}',
        tags: ['Deviating AWF Contribution'],
        summary: 'Delete a specific Deviating AWF contributions record',
        description:
          '__Activity name:__ DeleteDeviatingAwfContributionByDeviatingAwfContributionId\n\nDelete a Deviating AWF contribution record for the employment\n',
      })
      .input(z.object({ deviatingAwfContributionId: z.uuid() }))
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
                        .meta({
                          description: 'Describes the message',
                          examples: ['Invalid value for <field>'],
                        })
                        .exactOptional(),
                      id: z
                        .uuid()
                        .nullable()
                        .meta({
                          description:
                            'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                          examples: ['BrokenBusinessRule'],
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'a broken business rule indacateds that the given payload is not valide',
              }),
          ),
          z.object({ content: z.object({}).exactOptional() }),
        ),
      ),
  getProvidersEmployersEmployeesEmploymentsDeviatinghourlywagesDeviatingHourlyWageId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/deviatinghourlywages/{deviatingHourlyWageId}',
      tags: ['Deviating hourly wage'],
      summary: 'Details of an deviating hourly wage',
      description:
        '__Activity name :__ GetDeviatingHourlyWageByDeviatingHourlyWageId\n\nGet the details of a deviating hourly wage\n',
    })
    .input(
      z.object({
        deviatingHourlyWageId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployeesEmploymentsDeviatinghourlywagesDeviatingHourlyWageId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/deviatinghourlywages/{deviatingHourlyWageId}',
      tags: ['Deviating hourly wage'],
      summary: 'Edit a deviating hourly wage record',
      description:
        '__Activity name :__ PutDeviatingHourlyWageByDeviatingHourlyWageId\n\n__Metadata :__ No metadata as `payrollComponent` is read only in the PUT.\n',
    })
    .input(z.object({ deviatingHourlyWageId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsDeviatinghourlywagesDeviatingHourlyWageId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/deviatinghourlywages/{deviatingHourlyWageId}',
      tags: ['Deviating hourly wage'],
      summary: 'Delete a deviating hourly wage record',
      description:
        '__Activity name :__ DeleteDeviatingHourlyWageByDeviatingHourlyWageId\n\nDelete an existing deviating hourly wage record\n',
    })
    .input(z.object({ deviatingHourlyWageId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentfundsEmploymentFundId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/employmentfunds/{employmentFundId}',
      tags: ['Employment funds'],
      summary: 'Details of an employment fund',
      description:
        '__Activity name :__ GetEmploymentFundByEmploymentFundId\n\nGet the details of an employment fund\n',
    })
    .input(
      z.object({
        employmentFundId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployeesEmploymentsEmploymentfundsEmploymentFundId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/employmentfunds/{employmentFundId}',
      tags: ['Employment funds'],
      summary: 'Edit a employment fund record',
      description:
        '__Activity name :__ PutEmploymentFundByEmploymentFundId\n\n__Metadata :__ Possible options for fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the PUT URL.\n',
    })
    .input(z.object({ employmentFundId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsEmploymentfundsEmploymentFundId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/employmentfunds/{employmentFundId}',
      tags: ['Employment funds'],
      summary: 'Delete a specific employment fund record',
      description:
        '__Activity name :__ DeleteEmploymentFundByEmploymentFundId\n\nDelete an existing employment fund record.\n',
    })
    .input(z.object({ employmentFundId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsFiscalcompanycarsFiscalCompanyCarId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/fiscalcompanycars/{fiscalCompanyCarId}',
      tags: ['Fiscal company car'],
      summary: 'Details of a fiscal company car record',
      description:
        '__Activity name:__ GetFiscalCompanyCarByFiscalCompanyCarId\n\n\n Get the details of fiscal company car \n\n\n Please note this resource is related for the registration of the company car for tax purposes.\n This is NOT directly related to the registration of the company car(s) related to the HRM-module Verstrekking\n',
    })
    .input(z.object({ fiscalCompanyCarId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsFiscalcompanycarsFiscalCompanyCarId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/fiscalcompanycars/{fiscalCompanyCarId}',
      tags: ['Fiscal company car'],
      summary: 'Edit the details of a fiscal company car record',
      description:
        "__Activity name:__ PutFiscalCompanyCarByFiscalCompanyCarId\n\n\n Edit the details for a fiscal company car record.\n\n\n Please note this resource is related for the registration of the company car for tax purposes.\n This is NOT directly related to the registration of the company car(s) related to the HRM-module Verstrekking\n\n\n __Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
    })
    .input(z.object({ fiscalCompanyCarId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsFiscalcompanycarsFiscalCompanyCarId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/fiscalcompanycars/{fiscalCompanyCarId}',
      tags: ['Fiscal company car'],
      summary: 'Delete a specific fiscal company car record',
      description:
        '__Activity name:__ DeleteFiscalCompanyCarByFiscalCompanyCarId\n\nDelete a fiscal company car record for the employment\n\nPlease note this resource is related for the registration of the company car for tax purposes. This is NOT directly related to the registration of the company car(s) related to the HRM-module Verstrekking\n',
    })
    .input(z.object({ fiscalCompanyCarId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsFiscalpropertiesFiscalPropertiesId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/fiscalproperties/{fiscalPropertiesId}',
      tags: ['Fiscal properties'],
      summary: 'Details of a fiscal record',
      description:
        '__Activity name:__ GetFiscalPropertiesByFiscalPropertiesId\n\nGet the details of fiscal\n',
    })
    .input(z.object({ fiscalPropertiesId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsFiscalpropertiesFiscalPropertiesId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/fiscalproperties/{fiscalPropertiesId}',
      tags: ['Fiscal properties'],
      summary: 'Edit the details of a fiscal record',
      description:
        "__Activity name:__ PutFiscalPropertiesByFiscalPropertiesId\n\nEdit the details for a fiscal properties record\n\nPossible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
    })
    .input(z.object({ fiscalPropertiesId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsFiscalpropertiesFiscalPropertiesId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/fiscalproperties/{fiscalPropertiesId}',
      tags: ['Fiscal properties'],
      summary: 'Delete a specific fiscal properties record',
      description:
        '__Activity name:__ DeleteFiscalPropertiesByFiscalPropertiesId\n\nDelete a fiscal properties record for the employment\n',
    })
    .input(z.object({ fiscalPropertiesId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsHealthcareinsuranceactconfigurationsHealthcareInsuranceActConfigurationId:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/employees/employments/healthcareinsuranceactconfigurations/{healthcareInsuranceActConfigurationId}',
        tags: ['Healthcare Insurance Act'],
        summary: 'Details of a Healthcare Insurance Act record',
        description:
          '__Activity name:__ GetHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationId\n\nGet the details of a Healthcare Insurance Act configuration record\n',
      })
      .input(z.object({ healthcareInsuranceActConfigurationId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsHealthcareinsuranceactconfigurationsHealthcareInsuranceActConfigurationId:
    oc
      .route({
        method: 'PUT',
        path: '/providers/employers/employees/employments/healthcareinsuranceactconfigurations/{healthcareInsuranceActConfigurationId}',
        tags: ['Healthcare Insurance Act'],
        summary: 'Edit the details of a Healthcare Insurance Act record',
        description:
          "__Activity name:__ PutHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationId\n\nEdit the details for a Healthcare Insurance Act record\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
      })
      .input(z.object({ healthcareInsuranceActConfigurationId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsHealthcareinsuranceactconfigurationsHealthcareInsuranceActConfigurationId:
    oc
      .route({
        method: 'DELETE',
        path: '/providers/employers/employees/employments/healthcareinsuranceactconfigurations/{healthcareInsuranceActConfigurationId}',
        tags: ['Healthcare Insurance Act'],
        summary: 'Delete a specific Healthcare Insurance Act record',
        description:
          '__Activity name:__ DeleteHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationId\n\nDelete a Healthcare Insurance Act record for the employment\n',
      })
      .input(z.object({ healthcareInsuranceActConfigurationId: z.uuid() }))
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
                        .meta({
                          description: 'Describes the message',
                          examples: ['Invalid value for <field>'],
                        })
                        .exactOptional(),
                      id: z
                        .uuid()
                        .nullable()
                        .meta({
                          description:
                            'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                          examples: ['BrokenBusinessRule'],
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'a broken business rule indacateds that the given payload is not valide',
              }),
          ),
          z.object({ content: z.object({}).exactOptional() }),
        ),
      ),
  getProvidersEmployersEmployeesEmploymentsJournalallocationsJournalAllocationId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/journalallocations/{journalAllocationId}',
      tags: ['Journal allocation'],
      summary: 'Details of a journal allocation',
      description:
        '__Activity name:__ GetJournalAllocationByJournalAllocationId\n\nGet the details of a financial journal allocation record (journaliseren module). \n',
    })
    .input(z.object({ journalAllocationId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsJournalallocationsJournalAllocationId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/journalallocations/{journalAllocationId}',
      tags: ['Journal allocation'],
      summary: 'Edit the details of a journal allocation record',
      description:
        "__Activity name:__ PutJournalAllocationByJournalAllocationId\n\nEdit the details of a financial journal allocation record (journaliseren module)\n\n* Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n* Possible options dependent on a specific `startPeriod` can be acquired via `/metadata/year/{year}/period/{period}`\n",
    })
    .input(z.object({ journalAllocationId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsJournalallocationsJournalAllocationId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/journalallocations/{journalAllocationId}',
      tags: ['Journal allocation'],
      summary: 'Delete a specific journal allocation record',
      description:
        '__Activity name:__ DeleteJournalAllocationByJournalAllocationId\n\nDelete a journal allocation record\n',
    })
    .input(z.object({ journalAllocationId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsLeaveLeaveId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/leave/{leaveId}',
      tags: ['Leave'],
      summary: 'A single leave entry',
      description:
        '__Activity name :__ GetLeaveByLeaveId\n\nReturns one leave entry (either addition or subtraction).',
    })
    .input(
      z.object({
        leaveId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployeesEmploymentsLeaveLeaveId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/leave/{leaveId}',
      tags: ['Leave'],
      summary: 'Edit the details of a leave',
      description: '__Activity name :__ PutLeaveByLeaveId\n\nEdit the details of a leave\n',
    })
    .input(z.object({ leaveId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsLeaveLeaveId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/leave/{leaveId}',
      tags: ['Leave'],
      summary: 'Delete a specific leave record',
      description: '__Activity name :__ DeleteLeaveByLeaveId\n\nDelete an existing Leave record\n',
    })
    .input(z.object({ leaveId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsLeaveLeaveIdMetadata: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/leave/{leaveId}/metadata',
      tags: ['Leave'],
      summary: 'Get the values for the metadata fields',
      description:
        '__Activity name :__ GetLeaveMetadataByLeaveId\n\nReturns the metadata values for all the metadata fields.\n',
    })
    .input(
      z.object({
        leaveId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  patchProvidersEmployersEmployeesEmploymentsLeaverequests: oc.route({
    method: 'PATCH',
    path: '/providers/employers/employees/employments/leaverequests',
    tags: ['Leave request'],
    summary: 'Change the status of leave requests',
    description:
      "__Activity name :__ PatchLeaveRequestsByLeaveRequestIds\n\nThis endpoints changes the status of the list of leave requests provided in the request body to the provided status. The leave requests are processed one by one. The leave requests that had no error's will be commited to the database while those with an error will be skipped. If an error occured the service will return a 400 bad request with a message explaining what error occured for what ID (GUID).  The leave requests that where processed succesfully will not be returned in te response.\n",
  }),
  getProvidersEmployersEmployeesEmploymentsLeaverequestsLeaveRequestId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/leaverequests/{leaveRequestId}',
      tags: ['Leave request'],
      summary: 'Details of a leave request',
      description:
        '__Activity name :__ GetLeaveRequestByLeaveRequestId\n\nGet the details of a single leave request\n',
    })
    .input(
      z.object({
        leaveRequestId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployeesEmploymentsLeaverequestsLeaveRequestId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/leaverequests/{leaveRequestId}',
      tags: ['Leave request'],
      summary: 'Change the details of a leave request',
      description:
        '__Activity name :__ PutLeaveRequestByLeaveRequestId\n   \n\nChange the details of a Leave request\n\n__Important:__ A PUT is only allowed when the leave requests is in the status "submitted"/"ingediend". Only the field of `commentHandler`  may be editied in other statuses.\n',
    })
    .input(z.object({ leaveRequestId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsNotesNoteId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/notes/{noteId}',
      tags: ['Employment notes'],
      summary: 'Details of an employment note',
      description:
        '__Activity name :__ GetEmploymentNoteByNoteId\n\nGet the details of an employment note\n',
    })
    .input(
      z.object({
        noteId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployeesEmploymentsNotesNoteId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/notes/{noteId}',
      tags: ['Employment notes'],
      summary: 'Edit an employment note record',
      description:
        "__Activity name :__ PutEmploymentNoteByNoteId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding ` / metadata ` to the PUT URL.\n",
    })
    .input(z.object({ noteId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsNotesNoteId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/notes/{noteId}',
      tags: ['Employment notes'],
      summary: 'Delete an employment note record',
      description:
        '__Activity name :__ DeleteEmploymentNoteByNoteId\n\nDelete an existing note record\n',
    })
    .input(z.object({ noteId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsOrganizationalentitiesOrganizationalEntityId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/organizationalentities/{organizationalEntityId}',
      tags: ['Organizational entity'],
      summary: 'Details of an organizational entity',
      description:
        '__Activity name:__ GetOrganizationalEntityByOrganizationalEntityId\n\nGet the details of organizational entity\n',
    })
    .input(z.object({ organizationalEntityId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsOrganizationalentitiesOrganizationalEntityId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/organizationalentities/{organizationalEntityId}',
      tags: ['Organizational entity'],
      summary: 'Edit the details of an organizational entity',
      description:
        "__Activity name:__ PutOrganizationalEntityByOrganizationalEntityId\n\nEdit the details for an organizational entity\n\nPossible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
    })
    .input(z.object({ organizationalEntityId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsOrganizationalentitiesOrganizationalEntityId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/organizationalentities/{organizationalEntityId}',
      tags: ['Organizational entity'],
      summary: 'Delete a specific organizational entity record',
      description:
        '__Activity name:__ DeleteOrganizationalEntityByOrganizationalEntityId\n\nDelete a organizational entity for the employment\n',
    })
    .input(z.object({ organizationalEntityId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsOtherPayrollVariablesOtherPayrollVariablesId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/otherPayrollVariables/{otherPayrollVariablesId}',
      tags: ['Other payroll variables'],
      summary: 'Details of other payroll variables for an employment',
      description:
        '__Activity name :__ GetOtherPayrollVariablesByOtherPayrollVariablesId\n\nGet the details of other payroll variables for an employment\n',
    })
    .input(
      z.object({
        otherPayrollVariablesId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployeesEmploymentsOtherPayrollVariablesOtherPayrollVariablesId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/otherPayrollVariables/{otherPayrollVariablesId}',
      tags: ['Other payroll variables'],
      summary: 'Change the details of an other payroll variables record',
      description:
        "__Activity name :__ PutOtherPayrollVariablesByOtherPayrollVariablesId\n\nChange the details of an other payroll variables record\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
    })
    .input(z.object({ otherPayrollVariablesId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsOtherPayrollVariablesOtherPayrollVariablesId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/otherPayrollVariables/{otherPayrollVariablesId}',
      tags: ['Other payroll variables'],
      summary: 'Delete a specific other payroll variables record',
      description:
        '__Activity name :__ DeleteOtherPayrollVariablesByOtherPayrollVariablesId\n\nDelete an existing other payroll variables record (for an employment)\n',
    })
    .input(z.object({ otherPayrollVariablesId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsPaymentinformationnonsepaPaymentInformationNonSepaId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/paymentinformationnonsepa/{paymentInformationNonSepaId}',
      tags: ['Payment information non-SEPA'],
      summary: 'Get the details of a payment information non-SEPA',
      description:
        '__Activity name :__ GetPaymentInformationNonSepaByPaymentInformationNonSepaId\n\nGet the detail of a payment information non-SEPA record.\nFor a specific payroll component, the record indicates to which IBAN account number it should be related for the purpose of outgoing payments. \nThis includes, but is not limited to, the payment of wages for an employment.\nFor each payroll component there can only be one outgoing payment record per employment.\n',
    })
    .input(z.object({ paymentInformationNonSepaId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsPaymentinformationnonsepaPaymentInformationNonSepaId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/paymentinformationnonsepa/{paymentInformationNonSepaId}',
      tags: ['Payment information non-SEPA'],
      summary: 'Change the details of a payment information non-SEPA',
      description:
        "__Activity name :__ PutPaymentInformationNonSepaByPaymentInformationNonSepaId\n\nEdit an existing payment information non-SEPA record (for an employment).\nFor each unique payroll component there can only be one payment record per employment.\n\n__Metadata :__ Possible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n",
    })
    .input(z.object({ paymentInformationNonSepaId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsPaymentinformationnonsepaPaymentInformationNonSepaId:
    oc
      .route({
        method: 'DELETE',
        path: '/providers/employers/employees/employments/paymentinformationnonsepa/{paymentInformationNonSepaId}',
        tags: ['Payment information non-SEPA'],
        summary: 'Delete a payment information non-SEPA record',
        description:
          '__Activity name :__ DeletePaymentInformationNonSepaByPaymentInformationNonSepaId\n\nDelete a payment information non-SEPA record (for an employment)\n',
      })
      .input(z.object({ paymentInformationNonSepaId: z.uuid() }))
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
                        .meta({
                          description: 'Describes the message',
                          examples: ['Invalid value for <field>'],
                        })
                        .exactOptional(),
                      id: z
                        .uuid()
                        .nullable()
                        .meta({
                          description:
                            'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                          examples: ['BrokenBusinessRule'],
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'a broken business rule indacateds that the given payload is not valide',
              }),
          ),
          z.object({ content: z.object({}).exactOptional() }),
        ),
      ),
  getProvidersEmployersEmployeesEmploymentsPaymentinformationsepaPaymentInformationSepaId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/paymentinformationsepa/{paymentInformationSepaId}',
      tags: ['Payment information'],
      summary: 'Get the details of a payment information sepa',
      description:
        '__Activity name :__ GetPaymentInformationSepaBypaymentInformationSepaId\n\nGet the detail of a payment information SEPA record.\n \nFor a specific payroll component, the record indicates to which IBAN account number it should be related for the purpose of outgoing payments.  This includes, but is not limited to, the payment of wages for an employment. For each payroll component there can only be one outgoing payment record per employment.\n',
    })
    .input(z.object({ paymentInformationSepaId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsPaymentinformationsepaPaymentInformationSepaId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/paymentinformationsepa/{paymentInformationSepaId}',
      tags: ['Payment information'],
      summary: 'change the details of a payment information sepa',
      description:
        "__Activity name :__ PutPaymentInformationSepaByPaymentInformationSepaId\n\nEdit an existing SEPA payment-record (for an employment).\nFor each unique payroll component there can only be one payment record per employment.\nPossible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n",
    })
    .input(z.object({ paymentInformationSepaId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsPaymentinformationsepaPaymentInformationSepaId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/paymentinformationsepa/{paymentInformationSepaId}',
      tags: ['Payment information'],
      summary: 'Delete a specific SEPA payment-record record',
      description:
        '__Activity name :__ DeletePaymentInformationSepaByPaymentInformationSepaId\n\nDelete an existing SEPA payment-record (for an employment)\n',
    })
    .input(z.object({ paymentInformationSepaId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsPaymentinformationsepaseparatepaymentsPaymentInformationSepaSeparatePaymentId:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/employees/employments/paymentinformationsepaseparatepayments/{paymentInformationSepaSeparatePaymentId}',
        tags: ['Payment information separate payments'],
        summary: 'Get the details of a payment information SEPA separate payment record',
        description:
          '__Activity name :__ GetPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentId\n\nGet the detail of a payment information SEPA record. For a specific payroll component, the record indicates to which IBAN account number it should be related for the purpose of outgoing payments.  This includes, but is not limited to, the payment of wages for an employment.  For each payroll component there can only be one outgoing payment record per employment.\n',
      })
      .input(z.object({ paymentInformationSepaSeparatePaymentId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsPaymentinformationsepaseparatepaymentsPaymentInformationSepaSeparatePaymentId:
    oc
      .route({
        method: 'PUT',
        path: '/providers/employers/employees/employments/paymentinformationsepaseparatepayments/{paymentInformationSepaSeparatePaymentId}',
        tags: ['Payment information separate payments'],
        summary: 'Edit the details of a payment information separate payment record',
        description:
          '__Activity name :__ PutPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentId\n\nEdit an existing separate payment-record (for an employment). For each unique payroll component there can only be one payment record per employment.\n\n__Metadata :__ Not applicable for this resource.\n',
      })
      .input(z.object({ paymentInformationSepaSeparatePaymentId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsPaymentinformationsepaseparatepaymentsPaymentInformationSepaSeparatePaymentId:
    oc
      .route({
        method: 'DELETE',
        path: '/providers/employers/employees/employments/paymentinformationsepaseparatepayments/{paymentInformationSepaSeparatePaymentId}',
        tags: ['Payment information separate payments'],
        summary: 'Delete a payment information SEPA separate payment record',
        description:
          '__Activity name :__ DeletePaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentId\n\nDelete an existing SEPA payment-record (for an employment)\n',
      })
      .input(z.object({ paymentInformationSepaSeparatePaymentId: z.uuid() }))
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
                        .meta({
                          description: 'Describes the message',
                          examples: ['Invalid value for <field>'],
                        })
                        .exactOptional(),
                      id: z
                        .uuid()
                        .nullable()
                        .meta({
                          description:
                            'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                          examples: ['BrokenBusinessRule'],
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'a broken business rule indacateds that the given payload is not valide',
              }),
          ),
          z.object({ content: z.object({}).exactOptional() }),
        ),
      ),
  getProvidersEmployersEmployeesEmploymentsPayrollperioddataPayrollperioddataId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/payrollperioddata/{payrollperioddataId}',
      tags: ['Payroll period data'],
      summary: 'Details of a payroll period data',
      description:
        '__Activity name :__ GetPayrollPeriodDataByPayrollPeriodDataId <br/> <br/>         Get the details of payroll period data\n',
    })
    .input(z.object({ payrollperioddataId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsPayrollperioddataPayrollperioddataId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/payrollperioddata/{payrollperioddataId}',
      tags: ['Payroll period data'],
      summary: 'Edit the details of an payroll period data',
      description:
        "__Activity name :__ PutPayrollPeriodDataByPayrollPeriodDataId <br/> <br/>         Edit the details for payroll period data <br/> <br/> __Metadata :__ <br/> Possible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL <br/> Possible values for fields of the type 'metadata' that are PERIOD-specific can be acquired (GET) by adding `/metadata/year/{year}/period/{periodNumber}` to the PUT URL     <br/>\n",
    })
    .input(z.object({ payrollperioddataId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsPayrollperioddataPayrollperioddataId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/payrollperioddata/{payrollperioddataId}',
      tags: ['Payroll period data'],
      summary: 'Delete a specific payroll period data record',
      description:
        '__Activity name:__ DeletePayrollPeriodDataByPayrollPeriodDataId\n\nDelete a payroll period data record for the employment\n',
    })
    .input(z.object({ payrollperioddataId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsPensionbenefitsPensionBenefitId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/pensionbenefits/{pensionBenefitId}',
      tags: ['Pension benefit'],
      summary: 'Details of an pension benefit',
      description:
        '__Activity name :__ GetPensionBenefitByPensionBenefitId\n\nGet the details of a pension benefit\n',
    })
    .input(
      z.object({
        pensionBenefitId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployeesEmploymentsPensionbenefitsPensionBenefitId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/pensionbenefits/{pensionBenefitId}',
      tags: ['Pension benefit'],
      summary: 'Edit a pension benefit record',
      description:
        '__Activity name :__ PutPensionBenefitByPensionBenefitId\n\n__Metadata :__ No metadata\n',
    })
    .input(z.object({ pensionBenefitId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsPensionbenefitsPensionBenefitId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/pensionbenefits/{pensionBenefitId}',
      tags: ['Pension benefit'],
      summary: 'Delete a pension benefit record',
      description:
        '__Activity name :__ DeletePensionBenefitByPensionBenefitId\n\nDelete an existing pension benefit record\n',
    })
    .input(z.object({ pensionBenefitId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsProtectedearningsProtectedEarningsId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/protectedearnings/{protectedEarningsId}',
      tags: ['Protected earnings'],
      summary: 'Get the details of an protected earnings record',
      description:
        '__Activity name :__ GetProtectedEarningsByProtectedEarningsId\n\nGet the details of an protected earnings record\n',
    })
    .input(z.object({ protectedEarningsId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsProtectedearningsProtectedEarningsId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/protectedearnings/{protectedEarningsId}',
      tags: ['Protected earnings'],
      summary: 'Edit the details of an protected earnings record',
      description:
        '__Activity name :__ PutProtectedEarningsByProtectedEarningsId\n\nUpdate the details of a single protected earnings record\n\n__Metadata :__ There is no metadata for this resource\n',
    })
    .input(z.object({ protectedEarningsId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsProtectedearningsProtectedEarningsId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/protectedearnings/{protectedEarningsId}',
      tags: ['Protected earnings'],
      summary: 'Delete an protected earnings record',
      description:
        '__Activity name :__ DeleteProtectedEarningsByProtectedEarningsId\n\nDelete an existing protected earnings record\n',
    })
    .input(z.object({ protectedEarningsId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsSocialsecuritybenefitsSocialSecurityBenefitId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/socialsecuritybenefits/{socialSecurityBenefitId}',
      tags: ['Social security benefits'],
      summary: 'Details of a social security benefits record',
      description:
        '__Activity name:__ GetSocialSecurityBenefitBySocialSecurityBenefitId\n\nGet the details of a social security benefits record\n',
    })
    .input(z.object({ socialSecurityBenefitId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsSocialsecuritybenefitsSocialSecurityBenefitId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/socialsecuritybenefits/{socialSecurityBenefitId}',
      tags: ['Social security benefits'],
      summary: 'Edit the details of a social security benefits record',
      description:
        "__Activity name:__ PutSocialSecurityBenefitBySocialSecurityBenefitId\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the details for a social security record\n",
    })
    .input(z.object({ socialSecurityBenefitId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsSocialsecuritybenefitsSocialSecurityBenefitId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/socialsecuritybenefits/{socialSecurityBenefitId}',
      tags: ['Social security benefits'],
      summary: 'Delete a specific social security benefits record',
      description:
        '__Activity name:__ DeleteSocialSecurityBenefitBySocialSecurityBenefitId\n\nDelete a social security record for the employment\n',
    })
    .input(z.object({ socialSecurityBenefitId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsSocialsecurityconfigurationsSocialSecurityConfigurationId:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/employees/employments/socialsecurityconfigurations/{socialSecurityConfigurationId}',
        tags: ['Social security'],
        summary: 'Details of a social security record',
        description:
          '__Activity name:__ GetSocialSecurityConfigurationBySocialSecurityConfigurationId\n\nGet the details of a social security configuration record\n',
      })
      .input(z.object({ socialSecurityConfigurationId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsSocialsecurityconfigurationsSocialSecurityConfigurationId:
    oc
      .route({
        method: 'PUT',
        path: '/providers/employers/employees/employments/socialsecurityconfigurations/{socialSecurityConfigurationId}',
        tags: ['Social security'],
        summary: 'Edit the details of a social security record',
        description:
          '__Activity name:__ PutSocialSecurityConfigurationBySocialSecurityConfigurationId\n\nEdit the details for a social security record\n',
      })
      .input(z.object({ socialSecurityConfigurationId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsSocialsecurityconfigurationsSocialSecurityConfigurationId:
    oc
      .route({
        method: 'DELETE',
        path: '/providers/employers/employees/employments/socialsecurityconfigurations/{socialSecurityConfigurationId}',
        tags: ['Social security'],
        summary: 'Delete a specific social security record',
        description:
          '__Activity name:__ DeleteSocialSecurityConfigurationBySocialSecurityConfigurationId\n\nDelete a social security record for the employment\n',
      })
      .input(z.object({ socialSecurityConfigurationId: z.uuid() }))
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
                        .meta({
                          description: 'Describes the message',
                          examples: ['Invalid value for <field>'],
                        })
                        .exactOptional(),
                      id: z
                        .uuid()
                        .nullable()
                        .meta({
                          description:
                            'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                          examples: ['BrokenBusinessRule'],
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'a broken business rule indacateds that the given payload is not valide',
              }),
          ),
          z.object({ content: z.object({}).exactOptional() }),
        ),
      ),
  getProvidersEmployersEmployeesEmploymentsWachtgeldWachtegeldenId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/wachtgeld/{wachtegeldenId}',
      tags: ['Wachtgeld'],
      summary: 'Details of wachtgeld',
      description:
        '__Activity name :__ GetWachtgeldByWachtgeldId\n\nGet the details of a wachtgeld record\n',
    })
    .input(z.object({ wachtegeldenId: z.string(), wachtgeldId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsWachtgeldWachtegeldenId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/wachtgeld/{wachtegeldenId}',
      tags: ['Wachtgeld'],
      summary: 'Edit a wachtgeld record',
      description: '__Activity name :__ PutWachtgeldByWachtgeldId\n\n__Metadata :__ No metadata.\n',
    })
    .input(z.object({ wachtegeldenId: z.string(), wachtgeldId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsWachtgeldWachtegeldenId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/wachtgeld/{wachtegeldenId}',
      tags: ['Wachtgeld'],
      summary: 'Delete a wachtgeld record',
      description:
        '__Activity name :__ DeleteWachtgeldByWachtgeldId\n\nDelete an existing wachtgeld record\n',
    })
    .input(z.object({ wachtegeldenId: z.string(), wachtgeldId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsWagesWageId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/wages/{wageId}',
      tags: ['Wage'],
      summary: 'Details of a single wage',
      description: '__Activity name :__ GetWageByWageId\n\nGet the details of a single wage\n',
    })
    .input(z.object({ wageId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsWagesWageId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/wages/{wageId}',
      tags: ['Wage'],
      summary: 'Edit a wage',
      description:
        "__Activity name :__ PutWageByWageId\n\nEdit the details of a wage \n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT wage URL.\n\n        \nThe possible options for `payGrade` are scoped by a `payScale`. To obtain the pay grades for a pay scale a metadata call has to be performed with the following format `../wages/metadata/payscale/{key}`. Where {key} is the key of the `payScale` (obtained via the first metadata call) for which the pay grades are to be returned.\n",
    })
    .input(z.object({ wageId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsWagesWageId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/wages/{wageId}',
      tags: ['Wage'],
      summary: 'Delete a specific wage record',
      description:
        '__Activity name :__ DeleteWageByWageId\n\nDelete a wage record for the employment\n',
    })
    .input(z.object({ wageId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsWorkinghoursWorkinghoursId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/workinghours/{workinghoursId}',
      tags: ['Working hours'],
      summary: 'Details of the working hours',
      description:
        '__Activity name :__  GetWorkingHoursByWorkingHoursId <br/> <br/>  Get the details of a working hours record\n',
    })
    .input(z.object({ workinghoursId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsWorkinghoursWorkinghoursId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/workinghours/{workinghoursId}',
      tags: ['Working hours'],
      summary: 'Edit the working hours',
      description:
        "__Activity name :__  PutWorkingHoursByWorkingHoursId       <br/> <br/>  Create a new working hours record for an employment<br/>  Please note that so-called chain validation exists for working hours records. In other words, the time periods of records for an employment cannot overlap with each other.<br/> A new or changed startDate affects the endDate of its preceding record.<br/>  When PUT-ing a new record, the startDate must be greater then the preceding record's startDate.\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
    })
    .input(z.object({ workinghoursId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmploymentsWorkinghoursWorkinghoursId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/workinghours/{workinghoursId}',
      tags: ['Working hours'],
      summary: 'Delete a specific working hours record',
      description:
        '__Activity name :__ DeleteWorkingHoursByWorkingHoursId <br/> <br/>        Delete an existing working hours record (for an employment)\n',
    })
    .input(z.object({ workinghoursId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}',
      tags: ['Employment'],
      summary: 'Details of an employment',
      description:
        '__Activity name :__ GetEmploymentByEmploymentId\n\nGet the details for an employment\n',
    })
    .input(z.object({ employmentId: z.uuid() })),
  putProvidersEmployersEmployeesEmploymentsEmploymentId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/{employmentId}',
      tags: ['Employment'],
      summary: 'Edit the details of an employment',
      description:
        "__Activity name :__ PutEmploymentByEmploymentId\n\nEdit the details of an employment\n\nPossible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n",
    })
    .input(z.object({ employmentId: z.uuid() })),
  patchProvidersEmployersEmployeesEmploymentsEmploymentId: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/employees/employments/{employmentId}',
      tags: ['Employment'],
      summary: 'Edit the type of an employment',
      description:
        "__Activity name :__ PatchTypeOfEmploymentCategoryTypeFieldsByEmploymentId\n\nEdit a small subset of fields of an employment. \n\nPossible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n",
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdAbpfunds: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/abpfunds',
      tags: ['Abp funds'],
      summary: 'List of abp funds the employment partakes in',
      description:
        '__Activity name :__ GetAbpFundsByEmploymentId\n\nGet a list of the abp funds the employment partakes in.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdAbpfunds: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/abpfunds',
      tags: ['Abp funds'],
      summary: 'Activate an abp fund for an employment',
      description:
        '__Activity name :__ PostAbpFundByEmploymentId\n\n__Metadata :__ Possible options for fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults" to the POST URL.\n\nActivate an abp fund for an employment',
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdAttachmentsofearnings: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/attachmentsofearnings',
      tags: ['Attachment of earnings'],
      summary: 'Get a list of attachment of earnings records',
      description:
        '__Activity name :__ GetAttachmentOfEarningsByEmploymentId\n\nGet a list of attachment of earnings records\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdAttachmentsofearnings: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/attachmentsofearnings',
      tags: ['Attachment of earnings'],
      summary: 'Create a new attachment of earnings record',
      description:
        "__Activity name :__ PostAttachmentOfEarningsByEmploymentId\n\nCreate a new attachment of earnings record for an employment.\n\n__Metadata :__ Possible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdBasesforcalculation: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/basesforcalculation',
      tags: ['Base for calculation'],
      summary: 'List of bases for employment fund calculations.',
      description:
        '__Activity name :__ GetBasesForCalculationByEmploymentId\n\nGet a list of the bases (money) that are used as the base for certain calculations.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdBasesforcalculation: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/basesforcalculation',
      tags: ['Base for calculation'],
      summary: 'Add a base for calculation',
      description:
        "__Activity name :__ PostBaseForCalculationByEmploymentId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults` to the POST URL.\n\nAdd a base for calculation record.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdBasesforemploymentfundcalculation: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/basesforemploymentfundcalculation',
      tags: ['Base for employment fund calculation'],
      summary: 'List of bases for employment fund calculations.',
      description:
        '__Activity name :__ GetBasesForEmploymentFundCalculationByEmploymentId\n\nGet a list of the bases (money) that are used in employment fund calculations.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdBasesforemploymentfundcalculation: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/basesforemploymentfundcalculation',
      tags: ['Base for employment fund calculation'],
      summary: 'Add a base for employment fund calculation',
      description:
        '__Activity name :__ PostBaseForEmploymentFundCalculationByEmploymentId\n\n__Metadata :__ Possible options for fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults" to the POST URL.\n\nAdd a base for employment fund calculation.\n',
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdBenefitsInKind: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/benefitsInKind',
      tags: ['Benefit in kind'],
      summary: 'List Benefits in kind',
      description:
        '__Activity name:__ GetBenefitsInKindByEmploymentId\nGet a list of the Benefits in kind of the employment.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdBenefitsInKind: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/benefitsInKind',
      tags: ['Benefit in kind'],
      summary: 'Add a Benefit in kind for an employment',
      description:
        "__Activity name :__ PostBenefitInKindByEmploymentId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\n__Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdBenefitsanddeductions: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/benefitsanddeductions',
      tags: ['Benefits and deductions'],
      summary: 'list of benefits and deductions',
      description:
        '__Activity name :__ GetBenefitsAndDeductionsByEmploymentId\n\nGet a list of benefits and deductions for the employment\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdBenefitsanddeductions: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/benefitsanddeductions',
      tags: ['Benefits and deductions'],
      summary: 'Add a benefit or deduction record for the employment',
      description:
        "__Activity name :__ PostBenefitsAndDeductionsByEmploymentId\n\nAdd a benefit or deduction for the employment\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults` to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdCompanycars: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/companycars',
      tags: ['Company car'],
      summary: 'List of  company cars for an employment',
      description:
        '__Activity name:__ GetCompanyCarsByEmploymentId\n    \n\nGet the list of company cars for an employment. \n\nPlease note this resource is related for the registration of the company car for HRM purposes. This resource is NOT related to the registration of the fiscal company car(s) which is used in salary calculations.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdCompanycars: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/companycars',
      tags: ['Company car'],
      summary: 'Create a company car record for an employment',
      description:
        "__Activity name:__ PostCompanyCarByEmploymentId\n    \n\nCreate a company car record for an employment.\n\nPlease note this resource is related for the registration of the company car for HRM purposes. This resource is NOT related to the registration of the fiscal company car(s) which is used in salary calculations.\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ There are no defaults available.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  patchProvidersEmployersEmployeesEmploymentsEmploymentIdCorrectstartdate: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/employees/employments/{employmentId}/correctstartdate',
      tags: ['Employment'],
      summary: 'Correct the start (employment) date for an employment.',
      description:
        '__Activity name :__ PatchCorrectStartDateByEmploymentId\n\nEdit the starting date (i.e. the official first day of a contract) of an employment. Please note that changing the starting data for an employment affects multiple entities in Loket (e.g. wage-records etc). \n\n\n * With a correction of the starting date, you are responsible for the associated notifications. \n',
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdCostperhour: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/costperhour',
      tags: ['Cost per hour'],
      summary: 'List of costs per hour for an employment',
      description:
        '__Activity name:__ GetCostPerHourByEmploymentId\n    \n\nGet the list of costs per hour for an employment\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
        includeEstimation: z.stringbool().exactOptional(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdCostperhour: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/costperhour',
      tags: ['Cost per hour'],
      summary: 'Add a cost per hour for an employment',
      description:
        "__Activity name :__ PostCostPerHourByEmploymentId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\n__Defaults:__ Defaults can be acquired(GET)by adding `/defaults` to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdCustomfields: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/customfields',
      tags: ['Employment custom field'],
      summary: 'List employment custom fields for an employment',
      description:
        '__Activity name :__ GetEmploymentCustomFieldsByEmploymentId\n\nGet a list of the custom fields for an employment.\n\n__Note:__ custom fields are user defined at the employer level.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdCustomfields: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/customfields',
      tags: ['Employment custom field'],
      summary: 'Add an employment custom field for an employment',
      description:
        "__Activity name :__ PostEmploymentCustomFieldByEmploymentId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdCustomnotifications: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/customnotifications',
      tags: ['Custom notification'],
      summary: 'List custom notification',
      description:
        '__Activity name :__ GetCustomNotificationsByEmploymentId\nGet a list of the custom notifications of the employment.\n__Note:__ custom notifications are user defined for a specific employment.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdCustomnotifications: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/customnotifications',
      tags: ['Custom notification'],
      summary: 'Add a custom notification for an employment',
      description:
        "__Activity name :__ PostCustomNotificationByEmploymentId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\n__Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdDeclarations: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/declarations',
      tags: ['Declarations'],
      summary: 'List of declarations for an employment',
      description:
        '__Activity name :__ GetDeclarationsByEmploymentId\n\nReturns a list of declarations for the employments of the employer\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdDeviatingawfcontributions: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/deviatingawfcontributions',
      tags: ['Deviating AWF Contribution'],
      summary: 'List of Deviating AWF contributions records for an employment',
      description:
        '__Activity name:__ GetDeviatingAwfContributionsByEmploymentId\nGet the list of Deviating AWF contributions records for an employment\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdDeviatingawfcontributions: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/deviatingawfcontributions',
      tags: ['Deviating AWF Contribution'],
      summary: 'Create a Deviating AWF contributions record for an employment',
      description:
        "__Activity name:__ PostDeviatingAwfContributionByEmploymentId\nCreate a Deviating AWF contributions record for an employment\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\n__Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdDeviatinghourlywages: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/deviatinghourlywages',
      tags: ['Deviating hourly wage'],
      summary: 'List deviating hourly wage',
      description:
        '__Activity name :__ GetDeviatingHourlyWagesByEmploymentId\n\nGet a list of the deviating hourly wages of the employment.\n\n__Note:__ Loket.nl has different ways to register deviating hourly wage. \n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdDeviatinghourlywages: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/deviatinghourlywages',
      tags: ['Deviating hourly wage'],
      summary: 'Add a deviating hourly wage for an employment',
      description:
        "__Activity name :__ PostDeviatingHourlyWageByEmploymentId __Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL. __Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdDocuments: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/documents',
      tags: ['Employment dossier'],
      summary: 'Get a list of employment dossier documents',
      description:
        "__Activity name :__ GetDocumentsByEmploymentId\n\nGet a list of documents within the employee's employment dossier (werknemerdossier). Via Qwoater.\n",
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdDocuments: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/documents',
      tags: ['Employment dossier'],
      summary: 'Upload a document to the employment dossier',
      description:
        "__Activity name :__ PostDocumentByEmploymentId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\nUpload a document within the employee's employment dossier (werknemerdossier). Via Qwoater.\n",
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/documents/{documentId}',
      tags: ['Employment dossier'],
      summary: 'Download employment dossier document',
      description:
        '__Activity name :__ GetDocumentByEmploymentIdAndDocumentId\n\nDownload the file of a given employment dossier entry. Via Qwoater.\n',
      successDescription:
        'OK. Output type may be of any extension type that is supported by Qwoater.',
    })
    .input(z.object({ employmentId: z.uuid(), documentId: z.string() })),
  putProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/employments/{employmentId}/documents/{documentId}',
      tags: ['Employment dossier'],
      summary: 'Edit the details of an employment dossier document',
      description:
        '__Activity name:__ PutDocumentByEmploymentIdAndDocumentId\n\nEdit the details for a document in the employment dossier\n',
    })
    .input(z.object({ employmentId: z.uuid(), documentId: z.string() })),
  deleteProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/{employmentId}/documents/{documentId}',
      tags: ['Employment dossier'],
      summary: 'Delete a document in the employment dossier',
      description:
        '__Activity name:__ DeleteDocumentByEmploymentIdAndDocumentId\n\nDelete a document in the employment dossier\n',
    })
    .input(z.object({ employmentId: z.uuid(), documentId: z.string() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdAudittrail: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/documents/{documentId}/audittrail',
      tags: ['Employment dossier'],
      summary: 'Get audittrail for the document in the employment dossier',
      description:
        '__Activity name :__ GetAuditTrailByEmploymentIdAndDocumentId\n\nGet audittrail for the document in the employment dossier.\n',
    })
    .input(
      z.object({
        documentId: z.string(),
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdSignature: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/documents/{documentId}/signature',
      tags: ['Sign document'],
      summary: 'Signature details - Employment',
      description:
        '__Activity name :__ GetSignatureByEmploymentIdAndDocumentId\n\n__Metadata:__ No metadata available.\n\nRetrieve the status of the signing.\n',
    })
    .input(z.object({ employmentId: z.uuid(), documentId: z.string() })),
  deleteProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdSignature: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/employments/{employmentId}/documents/{documentId}/signature',
      tags: ['Sign document'],
      summary: 'Delete signature - Employment',
      description:
        '__Activity name :__ DeleteSignatureByEmploymentIdAndDocumentId\n\n__Metadata:__ No metadata available.\n\nDelete the proces to sign a document for an employment.\n',
      successDescription: 'OK.',
    })
    .input(z.object({ employmentId: z.uuid(), documentId: z.string() })),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdSignatureInitiate: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/documents/{documentId}/signature/initiate',
      tags: ['Sign document'],
      summary: 'Initiate signature - Employment',
      description:
        '__Activity name :__ PostInitiateSignatureByEmploymentIdAndDocumentId\n\n__Metadata:__ No metadata available. Defaults are available by adding /defaults to the path.\n\nInitiate the proces to sign a document for an employment by one or more signers.\n',
      successDescription: 'Initiated',
    })
    .input(z.object({ employmentId: z.uuid(), documentId: z.string() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdSignatureReport: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/documents/{documentId}/signature/report',
      tags: ['Sign document'],
      summary: 'Retrieve the report of the signing - Employment',
      description:
        '__Activity name :__ GetSignatureReportByEmploymentIdAndDocumentId\n\n__Metadata:__ No metadata available.\n\nReport of the signature.\n',
      successDescription: 'OK.',
    })
    .input(z.object({ employmentId: z.uuid(), documentId: z.string() })),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdDocumenttemplatesDocumentIdGeneratedocument:
    oc
      .route({
        method: 'POST',
        path: '/providers/employers/employees/employments/{employmentId}/documenttemplates/{documentId}/generatedocument',
        tags: ['Generate document'],
        summary: 'Generate a document for an employment',
        description:
          '__Activity name :__ PostGenerateDocumentByEmploymentIdAndDocumentId\n\n__Metadata:__ Available templates can be acquired(GET) at Employer level(/v2/providers/employers/{employerId}/documenttemplates/generatedocument/metadata).\n\nGenerate a document for an employment and store it in the employment dossier. Via Qwoater.\n',
        successDescription: 'OK. Document is generated and stored.',
      })
      .input(z.object({ employmentId: z.uuid(), documentId: z.string() })),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdDocumenttemplatesDocumentIdGeneratedocumentPreview:
    oc
      .route({
        method: 'POST',
        path: '/providers/employers/employees/employments/{employmentId}/documenttemplates/{documentId}/generatedocument/preview',
        tags: ['Generate document'],
        summary: 'Generate a document for an employment - preview',
        description:
          '__Activity name :__ PostGenerateDocumentPreviewByEmploymentIdAndDocumentId\n\n__Metadata:__ Available templates can be acquired(GET) at Employer level(/v2/providers/employers/{employerId}/documenttemplates/generatedocument/metadata).\n\nGenerate a document for an employment and receive a preview. Via Qwoater.\n',
        successDescription: 'OK.',
      })
      .input(z.object({ employmentId: z.uuid(), documentId: z.string() })),
  patchProvidersEmployersEmployeesEmploymentsEmploymentIdEmployeeprofile: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/employees/employments/{employmentId}/employeeprofile',
      tags: ['Activate employee profile'],
      summary: 'Activate employee profile for the employment',
      description:
        "__Activity name :__ PatchEmployeeProfileByEmploymentId\n\nCreate Fondsen, Grondslagen and toeslagen based on the employment's employeeProfile.\n",
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdEmploymentfunds: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/employmentfunds',
      tags: ['Employment funds'],
      summary: 'List of funds the employment partakes in',
      description:
        '__Activity name :__ GetEmploymentFundsByEmploymentId\n\nGet a list of the funds the employment partakes in.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdEmploymentfunds: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/employmentfunds',
      tags: ['Employment funds'],
      summary: 'Activate a fund for an employment',
      description:
        '__Activity name :__ PostEmploymentFundByEmploymentId\n\n__Metadata :__ Possible options for fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults" to the POST URL.\n\nActivate a fund for an employment',
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdFiscalcompanycars: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/fiscalcompanycars',
      tags: ['Fiscal company car'],
      summary: 'List of fiscal company cars for an employment',
      description:
        "__Activity name:__ GetFiscalCompanyCarsByEmploymentId\n    \n\nGet the list of fiscal company cars for an employment. \n\nPlease note this resource is related for the registration of the company car for tax purposes. This is NOT directly related to the registration of the company car(s) related to the HRM-module 'Verstrekking'\n",
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdFiscalcompanycars: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/fiscalcompanycars',
      tags: ['Fiscal company car'],
      summary: 'Create a fiscal company car record for an employment',
      description:
        "__Activity name:__ PostFiscalCompanyCarByEmploymentId\n    \n\nCreate a fiscal company cars record for an employment.\n\nPlease note this resource is related for the registration of the company car for tax purposes and will be included in the salary calculations.  This is NOT directly related to the registration of the company car(s) related to the HRM-module Verstrekking\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdFiscalproperties: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/fiscalproperties',
      tags: ['Fiscal properties'],
      summary: 'List of fiscal properties for an employment',
      description:
        '__Activity name:__ GetFiscalPropertiesByEmploymentId\n    \n\nGet the list of fiscal properties for an employment\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdFiscalproperties: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/fiscalproperties',
      tags: ['Fiscal properties'],
      summary: 'Create a fiscal record for an employment',
      description:
        "__Activity name:__ PostFiscalPropertiesByEmploymentId\n    \n\nCreate a fiscal properties record for an employment\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdHealthcareinsuranceactconfigurations: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/healthcareinsuranceactconfigurations',
      tags: ['Healthcare Insurance Act'],
      summary: 'List of Healthcare Insurance Act records for an employment',
      description:
        '__Activity name:__ GetHealthcareInsuranceActConfigurationsByEmploymentId\n    \n\nGet the list of Healthcare Insurance Act configuration records for an employment\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdHealthcareinsuranceactconfigurations: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/healthcareinsuranceactconfigurations',
      tags: ['Healthcare Insurance Act'],
      summary: 'Create a Healthcare Insurance Act record for an employment',
      description:
        "__Activity name:__ PostHealthcareInsuranceActConfigurationByEmploymentId\n    \n\nCreate a Healthcare Insurance Act configuration record for an employment\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdJournalallocations: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/journalallocations',
      tags: ['Journal allocation'],
      summary: 'List of journal allocations for an employment',
      description:
        '__Activity name:__ GetJournalAllocationsByEmploymentId\n    \n\nGet the list of financial journal allocations (journaliseren module) for an employment. \n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdJournalallocations: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/journalallocations',
      tags: ['Journal allocation'],
      summary: 'Create a new journal allocation record for an employment',
      description:
        "__Activity name:__ PostJournalAllocationByEmploymentId\n    \n\nCreate a new financial journal allocation record for an employment (journaliseren module).\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL. Possible options dependent on a specific `startPeriod` can be acquired via `/metadata/year/{year}/period/{period}\n\n__Defaults :__ There is NO /defaults endpoint available for this resource.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdLeave: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/leave',
      tags: ['Leave'],
      summary: 'List of all the leave entries',
      description:
        '__Activity name :__ GetLeaveByEmploymentId <br/>  <br/>  Returns all the leave entries (both addition and subtraction) for the given employment.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdLeave: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/leave',
      tags: ['Leave'],
      summary: 'Create a leave record for an employment',
      description:
        '__Activity name :__ PostLeaveByEmploymentId\n\nAdd a Leave record for an employment\n',
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveDefaults: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/leave/defaults',
      tags: ['Leave'],
      summary: 'Get the default values to be used when POSTing a new record',
      description:
        '__Activity name :__ GetLeaveDefaultsByEmploymentId\n\nReturns the default values for all the fields. In case no default is present `null` will be returned.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveMetadata: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/leave/metadata',
      tags: ['Leave'],
      summary: 'Get the values for the metadata fields',
      description:
        '__Activity name :__ GetLeaveMetadataByEmploymentId\n\nReturns the metadata values for all the metadata fields.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveOverviewYear: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/leave/overview/{year}',
      tags: ['Leave'],
      summary: 'Download the leave overview for an employment and year',
      description:
        '__Activity name :__ GetLeaveOverviewByEmploymentIdandYear\nDownload the leave overview for a year in a single PDF\n\n__Metadata :__ Possible options for `year` can be acquired (GET) the following URL /providers/employers/employees/employments/{employmentId}/leave/overview/metadata.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2018] }),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveProposedleavehours: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/leave/proposedleavehours',
      tags: ['Leave'],
      summary: 'Get the proposed number of leave hours for an employment',
      description:
        '__Activity name :__ GetProposedLeaveHoursByEmploymentId\n\nReturns the numberOfHours (only in hours) calculated based on the employments working- hours/schedual \n\n__Note:__  The function will only work if the employment is either linked to no leave policy or linked to only leave policy(s) that use hours as the unit of leave.\n\nFurther more how the leave hours are calculated can be managed in the leave policy with the `applyLeaveSchedule` and `working hours` resource with the field `calculateUsingWorkPattern.leaveHours` The order is as follows. If calculateUsingWorkPattern.leaveHours is true the work patern from workinghours is used otherwise if applyLeaveSchedule is set to true the `leavePattern` is used otherwise the workinghours are used\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
        startDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2022-08-01'] })
          .exactOptional(),
        endDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2022-08-07'] })
          .exactOptional(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdLeavebalances: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/leavebalances',
      tags: ['Leave balance'],
      summary: 'List of yearly leave balances for each leave type.',
      description:
        '__Activity name :__ GetLeaveBalancesByEmploymentId <br/>  <br/>  Returns the yearly leave balances for each leave type.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdLeavepolicies: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/leavepolicies',
      tags: ['Leave policy and employment links'],
      summary: 'Get list of linked leave policies for the employment',
      description:
        '__Activity name:__ GetLeavePoliciesByEmploymentId\n    \n\nGet the list of leave policies linked to the employment.\nIf a leave policy and employment are linked, that means the employment will be provided the leave based on the policy.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  patchProvidersEmployersEmployeesEmploymentsEmploymentIdLeavepolicies: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/employees/employments/{employmentId}/leavepolicies',
      tags: ['Leave policy and employment links'],
      summary: 'Link or unlink leave policies for the employment',
      description:
        "__Activity name:__ PatchLeavePoliciesByEmploymentId\n\n__Metadata :__ Possible options can be acquired (GET) by adding `/metadata` to the POST URL.\n\nThis endpoint enables the user to link or unlink multiple 'linkages' with one call.\n",
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaverequests: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/leaverequests',
      tags: ['Leave request'],
      summary: 'leave requests by employment',
      description:
        '__Activity name :__ GetLeaveRequestsByEmploymentId\n\nGet a list of all leave requests for the given employment\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdNotes: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/notes',
      tags: ['Employment notes'],
      summary: 'Get a list of notes for an employment.',
      description:
        '__Activity name :__ GetEmploymentNotesByEmploymentId\n\nGet a list of notes, available for the user, for the employment. \n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdNotes: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/notes',
      tags: ['Employment notes'],
      summary: 'Add a note for an employment',
      description:
        "__Activity name :__ PostEmploymentNoteByEmploymentId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\n__Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdOrganizationalentities: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/organizationalentities',
      tags: ['Organizational entity'],
      summary: 'List of organizational entities for an employment',
      description:
        '__Activity name:__ GetOrganizationalEntitiesByEmploymentId\n    \n\nGet the list of organizational entities for an employment\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdOrganizationalentities: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/organizationalentities',
      tags: ['Organizational entity'],
      summary: 'Create an organizational entity for an employment',
      description:
        "__Activity name:__ PostOrganizationalEntityByEmploymentId\n    \n\nCreate an organizational entity for an employment\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdOtherPayrollVariables: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/otherPayrollVariables',
      tags: ['Other payroll variables'],
      summary: 'List of other payroll variables for an employment',
      description:
        '__Activity name :__ GetOtherPayrollVariablesByEmploymentId\n\nGet a list of the other payroll variables for an employment Other payroll variables are a set of infrequently used properties for the payroll (wage tax and pension) proces\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdOtherPayrollVariables: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/otherPayrollVariables',
      tags: ['Other payroll variables'],
      summary: 'Add other payroll variables for an employment',
      description:
        "__Activity name :__ PostOtherPayrollVariablesByEmploymentId\n\nAdd other payroll variables for an employment.\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationnonsepa: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/paymentinformationnonsepa',
      tags: ['Payment information non-SEPA'],
      summary: 'Get a list of payment information non-SEPA',
      description:
        '__Activity name :__ GetPaymentInformationNonSepaByEmploymentId\n\nGet a list of payment information for non-SEPA bank accounts for an employment. These are payments to be performed that will NOT be based on an IBAN (which is the standard), so this is mostly useful for foreign payments that are not based within a SEPA-country. \n\nFor a specific payroll component, the record indicates to which account payments will be made.  This includes, but is not limited to, the payment of wages for an employment.\n\nFor each payroll component there can only be one payment Information record per employment.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationnonsepa: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/paymentinformationnonsepa',
      tags: ['Payment information non-SEPA'],
      summary: 'Create a new payment information non-SEPA record',
      description:
        "__Activity name :__ PostPaymentInformationNonSepaByEmploymentId\n\nCreate a new payment information non-SEPA record for an employment. For each unique payroll component there can only be one payment information non-SEPA record per employment.\n\n__Metadata :__ Possible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationsepa: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/paymentinformationsepa',
      tags: ['Payment information'],
      summary: 'Get a list of payment information sepa',
      description:
        "__Activity name :__ GetPaymentInformationSepaByEmploymentId\n\nGet a list of payment information for SEPA bank accounts (IBAN's) for an employment.\n \nFor a specific payroll component, the record indicates to which IBAN payments will be made. \nThis includes, but is not limited to, the payment of wages for an employment.\n \nFor each payroll component there can only be one payment information record per employment.\n",
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationsepa: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/paymentinformationsepa',
      tags: ['Payment information'],
      summary: 'create a new payment information sepa record',
      description:
        "__Activity name :__ PostPaymentInformationSepaByEmploymentId\n\nCreate a new Payment information SEPA record for an employment.<br/> For each unique payroll component there can only be one payment record per employment.\n\n__Metadata :__ Possible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationsepaseparatepayments: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/paymentinformationsepaseparatepayments',
      tags: ['Payment information separate payments'],
      summary: 'Get a list of payment information SEPA separate payment records',
      description:
        "__Activity name :__ GetPaymentInformationSepaSeparatePaymentByEmploymentId\n\nGet a list of records that indicate, if applicable, the bank account(s) (i.e. IBAN's) where a given amount of the net salary for this employment will be paid to.\n",
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationsepaseparatepayments: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/paymentinformationsepaseparatepayments',
      tags: ['Payment information separate payments'],
      summary: 'Create a new payment information SEPA separate payment record',
      description:
        "__Activity name :__ PostPaymentInformationSepaSeparatePaymentByEmploymentId\n\nCreate a new payment information SEPA separate payment record for an employment.<br/>\n\n__Metadata :__ Not applicable for this resource.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollSimulatorData: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/payrollSimulatorData',
      tags: ['Payroll simulator'],
      summary: 'Overview of the data used in a payroll simulation',
      description:
        '__Activity name :__ GetPayrollSimulatorDataByEmploymentId\n\nGet an overview of the data used in a payroll simulation\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollperioddata: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/payrollperioddata',
      tags: ['Payroll period data'],
      summary: 'list of payroll period data',
      description:
        '__Activity name :__ GetPayrollPeriodDataByEmploymentId <br/> <br/> Get a list of all payroll period data for an employment. Payroll period data relates to a single payroll period.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollperioddata: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/payrollperioddata',
      tags: ['Payroll period data'],
      summary: 'Create an payroll period data record for an employment',
      description:
        "__Activity name :__ PostPayrollPeriodDataByEmploymentId <br/> <br/>         Create a payroll period date record for an employment <br/> <br/> __Metadata :__ <br/> Possible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL <br/> Possible values for fields of the type 'metadata' that are PERIOD-specific can be acquired (GET) by adding `/metadata/year/{year}/period/{periodNumber}` to the POST URL <br/> __Default values :__ <br/> * Default values may be acquired by adding `/defaults` (GET) to the POST url\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  patchProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollperioddata: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/employees/employments/{employmentId}/payrollperioddata',
      tags: ['Payroll period data'],
      summary: 'Insert or update payroll period data',
      description:
        "**This endpoint is the REST alternative to the ImporteerGegevens (Variabele Gegevens) SOAP webservice functionality**  <br/> <br/> __Activity name :__ PatchPayrollPeriodDataByEmploymentId <br/> <br/>         This endpoint is typically used by applications that are considered to be leading in regard to the values for the payroll components they manage. For most (external) applications this will the most viable endpoint to achieve that functionality. Loket considers these parties as not interested in the current state of the payroll period data in the Loket.nl database. This endpoint is provided to make these scenarios easier to implement since no GET call is required to determine whether a POST or PUT call is to be performed to either insert or update payroll period data.\nBased on the current state of the database Loket.nl will either insert a new record or update the existing record with the supplied data.\n* A new record is created when the combination of `payrollPeriod`, `shift`, `payslipType`, `distributionUnit`, `costCenter` and `costUnit` is valid and _does not_ exist for the employment. Next to that, the objects consisting of `payrollComponent`, `value` and `attribute` are inserted into the database. <br />\n* An update is performed when the combination of `payrollPeriod`, `shift`, `payslipType`, `distributionUnit`, `costCenter` and `costUnit` _does_ exist for the employment. In that case the specified objects consisting of `payrollComponent`, `value` and `attribute` are inserted into the database, overwriting existing values. Existing records with a `payrollComponent.key` that is not supplied in the request are not modified. <br/> <br/> __Metadata :__ <br/> Possible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PATCH URL <br/> Possible values for fields of the type 'metadata' that are PERIOD-specific can be acquired (GET) by adding `/metadata/year/{year}/period/{periodNumber}` to the PATCH URL     <br/> <br/>   __Default values :__ <br/> Default values may be acquired by adding `/defaults` (GET) to the PATCH url . It is very much (!!!) recommended to acquire the defaults-objects first and use that information when inserting data for this employment. I.e. use the default values for costCenter, shift etcetera and the complement the object with the payroll components you want to provide. <br/> <br/>      __Extra background reading :__ <br/> It may be useful to read more about payroll period data (variabele gegevens, mutaties) on the Loket.nl [helpdesk portal](https://helpdesk.loket.nl/hc/nl/articles/115003667669-Variabele-mutaties-Individuele-vastlegging). Please note that this information is in Dutch and access is required. <br/>\n",
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollperiodresultsYearYear: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/payrollperiodresults/year/{year}',
      tags: ['Payslip'],
      summary: 'Get payroll period results of an employment for a year',
      description:
        "__Activity name :__ GetPayrollPeriodResultsByEmploymentIdAndYear\n\nDownload the payroll results (conform overzicht strook) of an employment per payroll period for the provided year.\n\n**Please note the following:**  There is a major functional difference between acquiring the payslips per payroll run or acquiring payroll results per payroll period(in this case a year). In Loket, for each (approved) run there will be payroll results for that run. Each employment with any results in that payroll run will have (one or more) payslips, these are the payroll results/ payslips for that run. Often these results relate to the payroll period for which that payroll run is performed, but the results may apply to other payroll periods. __For example:__ the payroll run for March may contain results that apply to the months January and/or February. (this may occur within a specific year)\n\n* Requesting payslips/results per RUN will provide you all payroll results from that specific payrollrun regardless of the period it applies to.\n* Requesting PERIOD results will provide you all (approved) payroll results for that period regardless of the payroll run it comes from.\n\nDe facto the payslips/results per RUN are your actual payslips (loonstrook). The results per period are more useful as an overview per period (overzichtstrook).\n\nOne more remark: the response of this endpoint is dependent on the role of the user. If the user has role 'werknemer' than the results shown are only based on those approved payroll runs where the ESS-date is on or before today. For other users the results will contain data from all approved payroll runs regardless of ESS-date.\n",
    })
    .input(
      z.object({
        employmentId: z.uuid(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2018] }),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdPayslips: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/payslips',
      tags: ['Payslip'],
      summary: 'List of payslips for an employment',
      description:
        "__Activity name :__ GetPayslipsByEmploymentId\n\nGet a list of payslips for the specified employment, including the GUID of the corresponding payroll run.\n\nThe function of this endpoint is dependent on the role of the user;\n* For users with the role of 'werknemer';  The endpoint only returns results for payrollruns that have the status 'approved' AND for which results of the payroll are available for ESS (based on the ESS-date of the payrollrun) .\n* For users with any other role (in most cases); the endpoin returns results for approved payrollruns irregardless of the ESS date.\n",
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdPayslipsSummaryPayrollPeriodId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/payslips/summary/{payrollPeriodId}',
      tags: ['Payslip'],
      summary: 'Download a cummulative payslip for a single payroll period',
      description:
        '__Activity name :__ GetPayrollPeriodSummaryByEmploymentIdAndPayrollPeriodId\n\nDownload a cummulative payslip for a single payroll period in a single PDF.\n\ne.g. If the employment has to payslips for a single period this endpoint will return one (summary)payslip that is the cummaltion of both the payslips.\n\n__Metadata :__ Possible options for `payrollPeriodId` can be acquired (GET) the following URL /providers/employers/employees/employments/{employmentId}/payslips/summary/metadata.\nPlease note that the returned payroll periods are dependend on the year filter setting for the employer. The options are, return payroll periodes for:\n \n* current payroll year * current and previous payroll year * all payroll years\n',
    })
    .input(z.object({ employmentId: z.uuid(), payrollPeriodId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdPayslipsPayrollrunId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/payslips/{payrollrunId}',
      tags: ['Payslip'],
      summary: 'Download payslips of an employment for a payrollrun',
      description:
        '__Activity name :__ GetPayslipsByEmploymentIdAndPayrollRunId\n\nDownload the payslips or its underlying payroll results of an employment for the specified payrollrun\n\n**Please note: this endpoint has two types of output:**\n* the payslip(s) as a single PDF-file\n* the underlying payroll result data for the payslip(s) in JSON-format  \n\nThis may be specified by providing the desired format in the `Accept` header of your request.\n',
    })
    .input(z.object({ employmentId: z.uuid(), payrollrunId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdPayslipsYear: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/payslips/{year}',
      tags: ['Payslip'],
      summary: 'Download payslips for an employment and year',
      description:
        '__Activity name :__ GetPayslipsByEmploymentIdAndYear\n\nDownload the payslips for a payroll year in a single PDF\n\n__Metadata :__ Possible options for `year` can be acquired (GET) the following URL /providers/employers/employees/employments/{employmentId}/payslips/metadata.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2018] }),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdPensionbenefits: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/pensionbenefits',
      tags: ['Pension benefit'],
      summary: 'List pension benefit',
      description:
        '__Activity name :__ GetPensionBenefitsByEmploymentId\n\nGet a list of the pension benefits of the employment.\n\n__Note:__ Loket.nl has different ways to register pension benefit. \n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdPensionbenefits: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/pensionbenefits',
      tags: ['Pension benefit'],
      summary: 'Add a pension benefit for an employment',
      description:
        '__Activity name :__ PostPensionBenefitByEmploymentId\n\n__Metadata :__ No metadata\n\n__Defaults :__ No default values\n',
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdProtectedearnings: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/protectedearnings',
      tags: ['Protected earnings'],
      summary: 'Get a list of protected earnings records',
      description:
        '__Activity name :__ GetProtectedEarningsByEmploymentId\n\nGet a list of protected earnings records\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdProtectedearnings: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/protectedearnings',
      tags: ['Protected earnings'],
      summary: 'Create a new protected earnings record',
      description:
        "__Activity name :__ PostProtectedEarningsByEmploymentId\n\nCreate a new protected earnings record for an employment.\n\n__Metadata :__ There is no metadata for this resource\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  patchProvidersEmployersEmployeesEmploymentsEmploymentIdReinstate: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/employees/employments/{employmentId}/reinstate',
      tags: ['Employment'],
      summary: 'Undo termination for an employment.',
      description:
        "__Activity name :__  PatchReinstateByEmploymentId\n\nreinstate for an employment. <br/> Effectively,  termination is reversed by using this endpoint and therefore the employment will be considered active again. \n\nMaak een uitdienst melding ongedaan.<br/> Effectief gezien, 'datum uit dienst' gegevens worden teruggedraaid waardoor het dienstverband weer als actief zal worden beschouwd in Loket <br/>\n",
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdSocialsecuritybenefits: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/socialsecuritybenefits',
      tags: ['Social security benefits'],
      summary: 'List of social security benefits records for an employment',
      description:
        '__Activity name:__ GetSocialSecurityBenefitsByEmploymentId\n    \n\nGet the list of social security benefits records for an employment\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdSocialsecuritybenefits: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/socialsecuritybenefits',
      tags: ['Social security benefits'],
      summary: 'Create a social security benefits record for an employment',
      description:
        "__Activity name:__ PostSocialSecurityBenefitByEmploymentId\n    \n\nCreate a social security benefits record for an employment\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdSocialsecurityconfigurations: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/socialsecurityconfigurations',
      tags: ['Social security'],
      summary: 'List of social security records for an employment',
      description:
        '__Activity name:__ GetSocialSecurityConfigurationsByEmploymentId\n    \n\nGet the list of social security configuration records for an employment\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdSocialsecurityconfigurations: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/socialsecurityconfigurations',
      tags: ['Social security'],
      summary: 'Create a social security record for an employment',
      description:
        "__Activity name:__ PostSocialSecurityConfigurationByEmploymentId\n    \n\nCreate a social security configuration record for an employment\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  patchProvidersEmployersEmployeesEmploymentsEmploymentIdTerminate: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/employees/employments/{employmentId}/terminate',
      tags: ['Employment'],
      summary: 'Terminate an employment.',
      description:
        "__Activity name :__  PatchTerminateByEmploymentId\n\nTerminate an employment. Effectively, the `endDate` of the employment will be set to the given date.<br/> Please note that setting the `endDate` for an employment affects multiple resources in Loket (e.g. wage, workingHours and absence). Note that the termination date is to be filled with the last day of employment.<br/>\n\nIf the termination needs to be reversed use the `../employments/{employmentId}/reinstate` endpoint. <br/> If the termination needs to be changed, use this endpoint to revise the termination data<br/>\n\nThe metadata for endOfEmploymentReason and endOfEmploymentReasonTaxAuthorities are included in the 'regular' metadata-endpoint of the Employment resource. \n",
    })
    .input(z.object({ employmentId: z.uuid() })),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdTransitioncompensation: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/transitioncompensation',
      tags: ['Create employment'],
      summary: 'Create transition compensation employment for existing employment',
      description:
        '__Activity name :__ PostTransitionCompensationEmploymentByEmploymentId\n\nCreate an additional employment for an already existing and terminated employment with the sole purpose to pay out a transition compensation.\n',
    })
    .input(z.object({ employmentId: z.uuid() })),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdTransitioncompensationCalculate: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/transitioncompensation/calculate',
      tags: ['Transition compensation'],
      summary: 'Calculate transition compensation',
      description:
        'This is a controller endpoint to perform a calculation. No actual data will be stored as a result of these actions.\n\n__Activity name :__ PostCalculateTransitionCompensationByEmploymentId\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults` to the POST URL. This will only include the default values for the input parameter fields (the actual calculation of the transition compensation is not part of that)\n\nA calculation help for determining the transition compensation amount. (rekenhulp transitievergoeding)\n',
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdTransitioncompensationCalculateDefaults: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/transitioncompensation/calculate/defaults',
      tags: ['Transition compensation'],
      summary: 'Get default input parameters transition compensation',
      description:
        '__Activity name :__ GetCalculateTransitionCompensationDefaultsByEmploymentId\n\n\n Get the default values of the input parameters for the POST action.\n',
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdWachtgeld: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/wachtgeld',
      tags: ['Wachtgeld'],
      summary: 'List wachtgeld',
      description:
        '__Activity name :__ GetWachtgeldByEmploymentId\n\nGet a list of wachtgeld of the employment.\n\n__Note:__ Wachtgeld, or redundancy pay, is an additional benefit that you receive on top of your unemployment benefit.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdWachtgeld: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/wachtgeld',
      tags: ['Wachtgeld'],
      summary: 'Add a wachtgeld for an employment',
      description:
        "__Activity name :__ PostWachtgeldByEmploymentId __Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL. __Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdWageprojection: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/wageprojection',
      tags: ['Wage projection'],
      summary: 'Perform a wage projection',
      description:
        '__Activity name :__ PostWageProjectionByEmploymentId\n\nThis endpoint can only be used for employments that are already known in the loket.nl system.\n\n__Metadata :__  No metadata endpoint available for this controller endpoint.\n\n__Defaults :__ No defaults endpoint available for this controller endpoint.',
    })
    .input(z.object({ employmentId: z.uuid() })),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdWageprojectionBasedOnDefaultClaConfiguration:
    oc
      .route({
        method: 'POST',
        path: '/providers/employers/employees/employments/{employmentId}/wageprojection/basedOnDefaultClaConfiguration',
        tags: ['Wage projection'],
        summary: 'Perform a wage projection based on a default CLA configuration',
        description:
          '__Activity name :__ PostWageprojectionBasedOnDefaultClaConfigurationByEmploymentId\n\nThis endpoint can be used to calculate a wage projection based on a default collective labor agreement (CLA) configuration.  The input fields allow for certain customizations.\n\n__Metadata :__  No metadata endpoint available for this controller endpoint.\n\n__Defaults :__ No defaults endpoint available for this controller endpoint.',
      })
      .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdWages: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/wages',
      tags: ['Wage'],
      summary: 'List of wages for an employment',
      description:
        '__Activity name :__ GetWagesByEmploymentId\n\nGet the list of wages for the employment\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdWages: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/wages',
      tags: ['Wage'],
      summary: 'Create an wage for an employment',
      description:
        "__Activity name :__ PostWageByEmploymentId\n\nCreate a new wage record for the given employment\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST Wage URL.\n\n        \nThe possible options for `payGrade` are scoped by a `payScale`. To obtain the pay grades for a pay scale a metadata call has to be performed with the following format `../wages/metadata/payscale/{key}`. Where {key} is the key of the `payScale` (obtained via the first metadata call) for which the pay grades are to be returned.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL and performing a GET action.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdWagesheetYear: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/wagesheet/{year}',
      tags: ['Payslip'],
      summary: 'Download wage sheets for an employment',
      description:
        '__Activity name :__ GetWageSheetByEmploymentIdAndYear\n\nDownload the wagesheet (loonstaat) for a payroll year\n\n__Metadata :__ Possible options for `year` can be acquired (GET) the following URL /providers/employers/employees/employments/{employmentId}/wagesheet/metadata.\n\nReturns the wage sheets for an employment\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2018] }),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdWorkinghours: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/workinghours',
      tags: ['Working hours'],
      summary: 'List of working hours for an employment',
      description:
        '__Activity name :__  GetWorkingHoursByEmploymentId  <br/> <br/>  Get the list of working hours for an employment <br/>\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmploymentsEmploymentIdWorkinghours: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/employments/{employmentId}/workinghours',
      tags: ['Working hours'],
      summary: 'Create the working hours for an employment',
      description:
        "__Activity name :__  PostWorkingHoursByEmploymentId <br/> <br/>  Create a new working hours record for an employment<br/>  Please note that so-called chain validation exists for working hours records. In other words, the time periods of records for an employment cannot overlap with each other.<br/> A new or changed startDate affects the endDate of its preceding record.<br/>  When POST-ing a new record, the startDate must be greater then the preceding record's startDate.\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employmentId: z.uuid() })),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdYearendstatements: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/yearendstatements',
      tags: ['Year-end statement'],
      summary: 'Year-end statements for the employment',
      description:
        '__Activity name :__ GetYearEndStatementsByEmploymentId\n\nGet a list of year-end statements (i.e. list of years for which year-end statements are available) for an employment\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployeesEmploymentsEmploymentIdYearendstatementsYear: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/employments/{employmentId}/yearendstatements/{year}',
      tags: ['Year-end statement'],
      summary: 'Download year-end statement of an employment for a year',
      description:
        '__Activity name :__ GetYearEndStatementForYearByEmploymentId\n\nDownload the year-end statement of an employment for a year.\n',
    })
    .input(
      z.object({
        employmentId: z.uuid(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2018] }),
      }),
    ),
  getProvidersEmployersEmployeesNotesNoteId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/notes/{noteId}',
      tags: ['Employee notes'],
      summary: 'Details of an employee note',
      description: '__Activity name :__ GetEmployeeNoteByNoteId\n\nGet the details of a note\n',
    })
    .input(
      z.object({
        noteId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployeesNotesNoteId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/notes/{noteId}',
      tags: ['Employee notes'],
      summary: 'Edit an employee note record',
      description:
        "__Activity name :__ PutEmployeeNoteByNoteId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding ` / metadata ` to the PUT URL.\n",
    })
    .input(z.object({ noteId: z.uuid() })),
  deleteProvidersEmployersEmployeesNotesNoteId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/notes/{noteId}',
      tags: ['Employee notes'],
      summary: 'Delete an employee note record',
      description:
        '__Activity name :__ DeleteEmployeeNoteByNoteId\n\nDelete an existing note record\n',
    })
    .input(z.object({ noteId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesPartnersPartnerId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/partners/{partnerId}',
      tags: ['Partner'],
      summary: 'Details of a single partner',
      description:
        '__Activity name :__ GetPartnerByPartnerId\n\nGet the details of a single partner\n',
    })
    .input(z.object({ partnerId: z.uuid() })),
  putProvidersEmployersEmployeesPartnersPartnerId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/partners/{partnerId}',
      tags: ['Partner'],
      summary: 'Edit the details for a partner',
      description:
        "__Activity name :__ PutPartnerByPartnerId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the partner information\n",
    })
    .input(z.object({ partnerId: z.uuid() })),
  deleteProvidersEmployersEmployeesPartnersPartnerId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/partners/{partnerId}',
      tags: ['Partner'],
      summary: 'Delete a specific partner record',
      description: '__Activity name :__ DeletePartnerByPartnerId\n\nDelete an existing partner\n',
    })
    .input(z.object({ partnerId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  patchProvidersEmployersEmployeesSelfservice: oc.route({
    method: 'PATCH',
    path: '/providers/employers/employees/selfservice',
    tags: ['Employee self service'],
    summary: "Change the employee's self service (ESS) access",
    description:
      "__Activity name :__ PatchEmployeeSelfServiceAccessByEmployeeId\n\nThis endpoint allows the user to change the status of access for the employee's to ESS (Werknemer.loket).\n",
  }),
  getProvidersEmployersEmployeesEmployeeId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/{employeeId}',
      tags: ['Employee'],
      summary: 'Details of an employee',
      description:
        '__Activity name :__ GetEmployeeByEmployeeId\n\nGet the details of a single employee\n',
    })
    .input(z.object({ employeeId: z.uuid() })),
  putProvidersEmployersEmployeesEmployeeId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/{employeeId}',
      tags: ['Employee'],
      summary: 'Edit the details of an employee',
      description:
        "__Activity name :__ PutEmployeeByEmployeeId\n\n\nEdit the employee details\n<br />\nPossible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n",
    })
    .input(z.object({ employeeId: z.uuid() })),
  getProvidersEmployersEmployeesEmployeeIdAbsences: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/{employeeId}/absences',
      tags: ['Absence'],
      summary: 'List of absences for an employee',
      description:
        '__Activity name :__ GetAbsencesByEmployeeId\n\nGet a list of all absences for the given employee\n',
    })
    .input(
      z.object({
        employeeId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmployeeIdAbsences: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/{employeeId}/absences',
      tags: ['Absence'],
      summary: 'Create an Absence for an employee',
      description:
        "__Activity name :__ PostAbsenceByEmployeeId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL. \n\nAdd an Absence (=verzuimmelding) for an employee. \n\n__Please note that if this endpoint is called succesfully both an absence (=verzuimmelding) AND one underlying absence progress (=verzuimverloop) will be created.__\n",
      successStatus: 201,
    })
    .input(z.object({ employeeId: z.uuid() })),
  getProvidersEmployersEmployeesEmployeeIdAbsencesOverview: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/{employeeId}/absences/overview',
      tags: ['Absence'],
      summary: 'Download the absence overview for an employee',
      description:
        '__Activity name :__ GetAbsenceOverviewByEmployeeId\n\nDownload the absence overview (verzuim) for a given time frame\n\n__Metadata :__ No metadata\n',
    })
    .input(
      z.object({
        employeeId: z.uuid(),
        startDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-01'] }),
        endDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-31'] }),
      }),
    ),
  getProvidersEmployersEmployeesEmployeeIdBenifyurl: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/{employeeId}/benifyurl',
      tags: ['Employee benefits'],
      summary: 'Get Benify URL for an employee',
      description:
        '__Activity name :__ GetBenifyUrlByEmployeeId\n\nGet a URL to access the Benify portal for an employee.\n',
    })
    .input(z.object({ employeeId: z.uuid() })),
  postProvidersEmployersEmployeesEmployeeIdChangeaddressrequest: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/{employeeId}/changeaddressrequest',
      tags: ['Change address request'],
      summary: 'Start the change address workflow for an employee',
      description:
        "__Activity name:__ PostChangeAddressRequestByEmployeeId\n  \n\nAllows the user to submit a change address request. Request because this request will trigger a workflow that might require the change to be approved.\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(z.object({ employeeId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  postProvidersEmployersEmployeesEmployeeIdChangecontactinformationrequest: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/{employeeId}/changecontactinformationrequest',
      tags: ['Change contactinformation request'],
      summary: 'Start the change contactinformation workflow for an employee',
      description:
        '__Activity name:__ PostChangeContactInformationRequestByEmployeeId\n  \n\nAllows the user to submit a change contactinformation request. Request because this request will trigger a workflow that might require the change to be approved.\n',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(z.object({ employeeId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmployeeIdChildren: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/{employeeId}/children',
      tags: ['Child'],
      summary: 'List of children for an employee',
      description:
        '__Activity name :__ GetChildrenByEmployeeId\n\n\n Get the list of children of the employee\n',
    })
    .input(
      z.object({
        employeeId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmployeeIdChildren: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/{employeeId}/children',
      tags: ['Child'],
      summary: 'Create an child for an employee',
      description:
        "__Activity name :__ PostChildByEmployeeId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL. \n\nAdd a child for an employee\n",
      successStatus: 201,
    })
    .input(z.object({ employeeId: z.uuid() })),
  getProvidersEmployersEmployeesEmployeeIdCitizenservicenumber: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/{employeeId}/citizenservicenumber',
      tags: ['Employee'],
      summary: 'Citizen service number of an employee',
      description:
        '__Activity name :__ GetCitizenServiceNumberByEmployeeId\n\nGet the citizen service number of an employee. BSN is separately authorized in Loket and is therefore designed to have its own activities.\n',
    })
    .input(z.object({ employeeId: z.uuid() })),
  putProvidersEmployersEmployeesEmployeeIdCitizenservicenumber: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/employees/{employeeId}/citizenservicenumber',
      tags: ['Employee'],
      summary: 'Update the citizen service number of an employee',
      description:
        '__Activity name :__ PutCitizenServiceNumberByEmployeeId\n\nUpdate the citizen service number of an employee.  BSN is separately authorized in Loket and is therefore designed to have its own activities.\n',
    })
    .input(z.object({ employeeId: z.uuid() })),
  getProvidersEmployersEmployeesEmployeeIdContacts: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/{employeeId}/contacts',
      tags: ['Contact'],
      summary: 'List of contacts for an employee',
      description:
        '__Activity name :__ GetContactsByEmployeeId\n\nGet list of contacts for an employee\n',
    })
    .input(
      z.object({
        employeeId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmployeeIdContacts: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/{employeeId}/contacts',
      tags: ['Contact'],
      summary: 'Create a contact for an employee',
      description:
        "__Activity name :__ PostContactByEmployeeId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ No default values\n\nCreate a new contact for an employee\n",
      successStatus: 201,
    })
    .input(z.object({ employeeId: z.uuid() })),
  getProvidersEmployersEmployeesEmployeeIdCustomfields: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/{employeeId}/customfields',
      tags: ['Employee custom field'],
      summary: 'List employee custom fields for an employee',
      description:
        '__Activity name :__ GetEmployeeCustomFieldsByEmployeeId\n\nGet a list of the custom fields for an employee.\n\n__Note:__ custom fields are user defined at the employer level.\n',
    })
    .input(
      z.object({
        employeeId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmployeeIdCustomfields: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/{employeeId}/customfields',
      tags: ['Employee custom field'],
      summary: 'Add an employee custom field for an employee',
      description:
        "__Activity name :__ PostEmployeeCustomFieldByEmployeeId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employeeId: z.uuid() })),
  getProvidersEmployersEmployeesEmployeeIdEducations: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/{employeeId}/educations',
      tags: ['Education'],
      summary: 'List of educations for an employee',
      description:
        '__Activity name :__ GetEducationsByEmployeeId\n\nGet list of educations for an employee\n',
    })
    .input(
      z.object({
        employeeId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmployeeIdEducations: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/{employeeId}/educations',
      tags: ['Education'],
      summary: 'Create a education for an employee',
      description:
        "__Activity name :__ PostEducationByEmployeeId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ No default values\n\nCreate a new education for an employee\n",
      successStatus: 201,
    })
    .input(z.object({ employeeId: z.uuid() })),
  getProvidersEmployersEmployeesEmployeeIdEmployments: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/{employeeId}/employments',
      tags: ['Employment'],
      summary: 'List of employments for an employee',
      description:
        '__Activity name :__ GetEmploymentsByEmployeeId\n\nGet the list of employments for an employee\n',
    })
    .input(
      z.object({
        employeeId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmployeeIdEmployments: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/{employeeId}/employments',
      tags: ['Create employment'],
      summary: 'Create employment for existing employee',
      description:
        '__Activity name :__ PostEmploymentByEmployeeId\n\nCreate an additional employment for an already existing employee.\n\nPlease note that the creation of an Employment is not RESTful by design.\n\nIn Loket, when a new Employee is created it will have to be created including its underlying Employment and its accessory resources. This specific endpoint is relevant in the following scenario: there is already an Employee with at least one Employment, and one wishes to create an additional Employment for that currently existing Employee. When successfully calling this endpoint, an Employment with its accessory resources will be created.\n\n__Metadata :__ \n* Possible options (metadata) for generic fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the URL.\n* Possible options dependent on a specific payrollAdministration can be acquired by adding `/metadata/payrolladministration/{payrollAdministrationId}` to the url.\n* Possible options for payGrade can be acquired by adding `metadata/payrolladministration/{payrollAdministrationId}/payscale/{payScaleKey}` to the url.\n\nA `payGrade` has time based values dictating the wage for a given period. These values can be acquired by performing another metadata request by adding `/metadata/payrolladministration/{payrollAdministrationId}/payscale/{payScaleKey}/paygrade/{payGradeKey}` to the url. This endpoint has the optional parameter "date" that may be used to specifying a measure date.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults` to the URL. \n\n        \nDefault values that are dependent on the selected payroll administration can be acquired by adding `../providers/employers/employees/employments/defaults/payrolladministration/{payrollAdministrationId}` to the URL.\n\n__NonPayrollAdministrations__ For nonPayrollAdministrations the equivalent metaData-endpoints are also available as described above.  Also, a defaults endpoint is available for the nonPayrollAdministration.  Please note that this requires `../nonpayrolladministrations/{nonPayrollAdministrationId}` in the path.\n',
      successStatus: 201,
    })
    .input(z.object({ employeeId: z.uuid() })),
  getProvidersEmployersEmployeesEmployeeIdNotes: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/{employeeId}/notes',
      tags: ['Employee notes'],
      summary: 'Get a list of notes for an employee.',
      description:
        '__Activity name :__ GetEmployeeNotesByEmployeeId\n\nGet a list of notes, available for the user, for the employee. \n',
    })
    .input(
      z.object({
        employeeId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmployeeIdNotes: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/{employeeId}/notes',
      tags: ['Employee notes'],
      summary: 'Add a note for an employee',
      description:
        "__Activity name :__ PostEmployeeNoteByEmployeeId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\n__Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employeeId: z.uuid() })),
  getProvidersEmployersEmployeesEmployeeIdOccupationaldisabilities: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/{employeeId}/occupationaldisabilities',
      tags: ['Occupational disability'],
      summary: 'List of occupational disabilities for an employee',
      description:
        '__Activity name :__ GetOccupationalDisabilitiesByEmployeeId\n\nGet the list of occupational disabilities for an employee. This endpoint returns occupational disability information regarding the Occupational Disability Insurance Act (WAO) and Work Capacity Act (WIA).\n',
    })
    .input(
      z.object({
        employeeId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployeesEmployeeIdPartners: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/{employeeId}/partners',
      tags: ['Partner'],
      summary: 'List of partners for an employee',
      description:
        '__Activity name :__ GetPartnersByEmployeeId\n\nGet the list of partners of the employee\n',
    })
    .input(
      z.object({
        employeeId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployeesEmployeeIdPartners: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/{employeeId}/partners',
      tags: ['Partner'],
      summary: 'Create the partner for an employee',
      description:
        "__Activity name :__ PostPartnerByEmployeeId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__  Default values for a new object can be acquired by adding `/defaults' to the POST URL. \n\nCreate the partner for an employee\n",
      successStatus: 201,
    })
    .input(z.object({ employeeId: z.uuid() })),
  getProvidersEmployersEmployeesEmployeeIdPhoto: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/{employeeId}/photo',
      tags: ['Employee'],
      summary: 'Photo of an employee',
      description:
        '__Activity name :__ GetEmployeePhotoByEmployeeId\n\nPhoto of the employee to use as an avatar/profile picture\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n',
    })
    .input(z.object({ employeeId: z.uuid() })),
  postProvidersEmployersEmployeesEmployeeIdPhoto: oc
    .route({
      method: 'POST',
      path: '/providers/employers/employees/{employeeId}/photo',
      tags: ['Employee'],
      summary: 'Post employee photo',
      description:
        '__Activity name :__ PostEmployeePhotoByEmployeeId\n\nPhoto of the employee to use as an avatar/profile picture\n',
    })
    .input(z.object({ employeeId: z.uuid() })),
  deleteProvidersEmployersEmployeesEmployeeIdPhoto: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/employees/{employeeId}/photo',
      tags: ['Employee'],
      summary: 'Delete employee photo',
      description:
        '__Activity name :__ DeleteEmployeePhotoByEmployeeId\n\nPhoto of the employee to use as an avatar/profile picture\n',
    })
    .input(z.object({ employeeId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployeesEmployeeIdPhotoVersion: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/{employeeId}/photo/{version}',
      tags: ['Employee'],
      summary: 'Photo of an employee',
      description:
        '__Activity name :__ GetEmployeePhotoByEmployeeIdAndVersion\n\nPhoto of the employee to use as an avatar/profile picture\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n',
    })
    .input(z.object({ employeeId: z.uuid(), version: z.uuid() })),
  patchProvidersEmployersEmployeesEmployeeIdRevokeEmployeeSelfServiceAccess: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/employees/{employeeId}/revokeEmployeeSelfServiceAccess',
      tags: ['Employee'],
      summary: 'Set the date on which to revoke ESS access',
      description:
        "__Activity name :__ PatchRevokeEmployeeSelfServiceAccessByEmployeeId\n\nThis endpoint allows the user to set the 'revokeEmployeeSelfServiceAccessOn'. This date indicates on what day the access to WerknemerLoket (Employee Self Service) will be revoked (this is done by scheduled tasks that run during the night). This is particularly useful for situations where for example the employer wants to restrict access at a specific date in the future, for example 1st of May in the next year.\n\nThe value may be set to NULL and thus clearing the date on which access would be revoked. Please note that this endpoint will not automatically 'unblock' an Employee, as that would require a specific action.\n",
    })
    .input(z.object({ employeeId: z.uuid() })),
  getProvidersEmployersEmployeesEmployeeIdSelfservice: oc
    .route({
      method: 'GET',
      path: '/providers/employers/employees/{employeeId}/selfservice',
      tags: ['Employee self service'],
      summary: 'Details of and employees self service portal status',
      description:
        '__Activity name :__ GetEmployeeSelfServiceByEmployeeId\n\nGet the details of an employee with regards to ESS access\n',
    })
    .input(
      z.object({
        employeeId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersFunctionsFunctionId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/functions/{functionId}',
      tags: ['Functions'],
      summary: 'Details of a function',
      description: '__Activity name:__ GetFunctionByFunctionId\n\nGet the details of function\n',
    })
    .input(z.object({ functionId: z.uuid() })),
  putProvidersEmployersFunctionsFunctionId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/functions/{functionId}',
      tags: ['Functions'],
      summary: 'Edit the details of a function',
      description:
        '__Activity name:__ PutFunctionByFunctionId\n\nEdit the details for a function\n\n__Metadata:__ No metadata\n',
    })
    .input(z.object({ functionId: z.uuid() })),
  getProvidersEmployersLastmodifiedversionnumbers: oc
    .route({
      method: 'GET',
      path: '/providers/employers/lastmodifiedversionnumbers',
      tags: ['Last modified version numbers'],
      summary: 'List of employer last modified version numbers',
      description:
        "__Activity name :__ GetEmployerLastModifiedVersionNumbersByUser\n\n**What does the 'last modified' version number reflect**\n\nThe sequence number of an employer is a sequential number that reflects whether any changes have occurred in any of its UNDERLYING employments.\n\nMore precisely, it reflects the sequence number after the latest change of any database record that relates to an employment within this employer.   What we consider to be 'underlying' employment data is based on a predefined set of tables, and of course given id.  This predefined set of tables can be found [here](../TablesLastModifiedVersionNumber.xlsx)\n\nThe scope of this predefined set is to represent 'static' employment data (vaste gegevens), and thus excludes payroll period data (variabele gegevens).\n\n**When to use**\n\nThis endpoint is most useful for integrations that regularly synchronize Loket employment data with another system.  As there are no webhooks available, in practice these integrations would need to regularly poll all data to see whether there any changes in the employment data.  The most elementary approach of getting all employment data every time you sync acquires a LOT of calls, in some cases even millions per day.  Even though we can handle quite a lot, this is not always the desired way for both client and server. Hence, this endpoint enables an alternative solution to set up such an integration.\n\n**How to use**\n\nWith every update (including additions and deletions) the version number will increase. I.e. the version number will NEVER decrease over time.  (Please note this is not only true within the context of a single employer (or any other entity) but applies to all changes in the database).\nConsequently, in practice one would use this endpoint to check if any empLoyer version numbers have increased by applying the filter query parameter to the version field, for example `?filter=version gt 70429274`.\n\n*Recommended usage*\n\n* Perform your regular synchronization of static employment data\n* Store the highest version number, for which you have now processed all changes. (You may use the following parameter to do this `?orderBy=-lastModifiedVersionNumber` )\n* Next time you want to perform synchronization. Call this endpoint with parameter `?filter=lastModifiedVersionNumber gt {{YourVersionNumber}}`\n* Only get employment information for employers that are included in that filtered list. (exclude all other employers as you already know there have been no changes since the last synchronization)\n",
    })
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersLeavePoliciesAgebasedleaveAgeBasedLeaveId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/leavePolicies/agebasedleave/{ageBasedLeaveId}',
      tags: ['Leave policy'],
      summary: 'An age based leave record',
      description:
        '__Activity name :__ GetAgeBasedLeaveByAgeBasedLeaveId\n\nReturns one leave age based leave record',
    })
    .input(
      z.object({
        ageBasedLeaveId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersLeavePoliciesAgebasedleaveAgeBasedLeaveId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/leavePolicies/agebasedleave/{ageBasedLeaveId}',
      tags: ['Leave policy'],
      summary: 'Edit the details of an age based leave',
      description:
        '__Activity name :__ PutAgeBasedLeaveByAgeBasedLeaveId\n\nEdit the details of an age based leave record\n',
    })
    .input(z.object({ ageBasedLeaveId: z.uuid() })),
  deleteProvidersEmployersLeavePoliciesAgebasedleaveAgeBasedLeaveId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/leavePolicies/agebasedleave/{ageBasedLeaveId}',
      tags: ['Leave policy'],
      summary: 'Delete an age based leave record',
      description:
        '__Activity name :__ DeleteAgeBasedLeaveByAgeBasedLeaveId\n\nDelete an age based leave record\n',
    })
    .input(z.object({ ageBasedLeaveId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersLeavePoliciesWagebasedleaveWageBasedLeaveId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/leavePolicies/wagebasedleave/{wageBasedLeaveId}',
      tags: ['Leave policy'],
      summary: 'A wage based leave record',
      description:
        '__Activity name :__ GetWageBasedLeaveByAgeBasedLeaveId\n\nReturns one leave wage based leave record',
    })
    .input(
      z.object({
        wageBasedLeaveId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersLeavePoliciesWagebasedleaveWageBasedLeaveId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/leavePolicies/wagebasedleave/{wageBasedLeaveId}',
      tags: ['Leave policy'],
      summary: 'Edit the details of a wage based leave',
      description:
        '__Activity name :__ PutWageBasedLeaveByWageBasedLeaveId\n\nEdit the details of a wage based leave record\n',
    })
    .input(z.object({ wageBasedLeaveId: z.uuid() })),
  deleteProvidersEmployersLeavePoliciesWagebasedleaveWageBasedLeaveId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/leavePolicies/wagebasedleave/{wageBasedLeaveId}',
      tags: ['Leave policy'],
      summary: 'Delete a wage based leave record',
      description:
        '__Activity name :__ DeleteWageBasedLeaveByWageBasedLeaveId\n\nDelete a wage based leave record\n',
    })
    .input(z.object({ wageBasedLeaveId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersLeavePoliciesYearsofservicebasedleaveYearsOfServiceBasedLeaveId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/leavePolicies/yearsofservicebasedleave/{yearsOfServiceBasedLeaveId}',
      tags: ['Leave policy'],
      summary: 'A years of service based leave record',
      description:
        '__Activity name :__ GetYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveId\n\nReturns one leave years of service based leave record',
    })
    .input(
      z.object({
        yearsOfServiceBasedLeaveId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersLeavePoliciesYearsofservicebasedleaveYearsOfServiceBasedLeaveId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/leavePolicies/yearsofservicebasedleave/{yearsOfServiceBasedLeaveId}',
      tags: ['Leave policy'],
      summary: 'Edit the details of a years of service based leave',
      description:
        '__Activity name :__ PutYearsOFServiceBasedLeaveByYearsOfServiceBasedLeaveId\n\nEdit the details of a years of service based leave record\n',
    })
    .input(z.object({ yearsOfServiceBasedLeaveId: z.uuid() })),
  deleteProvidersEmployersLeavePoliciesYearsofservicebasedleaveYearsOfServiceBasedLeaveId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/leavePolicies/yearsofservicebasedleave/{yearsOfServiceBasedLeaveId}',
      tags: ['Leave policy'],
      summary: 'Delete an years of service based leave record',
      description:
        '__Activity name :__ DeleteYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveId\n\nDelete an years of service based leave record\n',
    })
    .input(z.object({ yearsOfServiceBasedLeaveId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersLeavePoliciesLeavePolicyId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/leavePolicies/{leavePolicyId}',
      tags: ['Leave policy'],
      summary: 'A single leave policy',
      description: '__Activity name :__ GetLeavePolicyByLeavePolicyId\n\nReturns one leave policy',
    })
    .input(
      z.object({
        leavePolicyId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersLeavePoliciesLeavePolicyId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/leavePolicies/{leavePolicyId}',
      tags: ['Leave policy'],
      summary: 'Edit the details of a leave policy',
      description:
        '__Activity name :__ PutLeavePolicyByLeavePolicyId\n\nEdit the details of a leave policy\n',
    })
    .input(z.object({ leavePolicyId: z.uuid() })),
  deleteProvidersEmployersLeavePoliciesLeavePolicyId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/leavePolicies/{leavePolicyId}',
      tags: ['Leave policy'],
      summary: 'Delete a leave policy',
      description:
        '__Activity name :__ DeleteLeavePolicyByLeavePolicyId\n\nDelete a Leave policy\n',
    })
    .input(z.object({ leavePolicyId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersLeavePoliciesLeavePolicyIdAgebasedleave: oc
    .route({
      method: 'GET',
      path: '/providers/employers/leavePolicies/{leavePolicyId}/agebasedleave',
      tags: ['Leave policy'],
      summary: 'Age based leave',
      description:
        '__Activity name :__ GetAgeBasedLeaveByLeavePolicyId <br/>  <br/>  Returns the age based leave for the given leave policy.\n',
    })
    .input(
      z.object({
        leavePolicyId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersLeavePoliciesLeavePolicyIdAgebasedleave: oc
    .route({
      method: 'POST',
      path: '/providers/employers/leavePolicies/{leavePolicyId}/agebasedleave',
      tags: ['Leave policy'],
      summary: 'Create an age based leave record',
      description:
        '__Activity name :__ PostAgeBasedLeaveByLeavePolicyId\n\nAdd an age based leave \n',
      successStatus: 201,
    })
    .input(z.object({ leavePolicyId: z.uuid() })),
  getProvidersEmployersLeavePoliciesLeavePolicyIdWagebasedleave: oc
    .route({
      method: 'GET',
      path: '/providers/employers/leavePolicies/{leavePolicyId}/wagebasedleave',
      tags: ['Leave policy'],
      summary: 'Wage based leave',
      description:
        '__Activity name :__ GetWageBasedLeaveByLeavePolicyId <br/>  <br/>  Returns the wage based leave for the given leave policy.\n',
    })
    .input(
      z.object({
        leavePolicyId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersLeavePoliciesLeavePolicyIdWagebasedleave: oc
    .route({
      method: 'POST',
      path: '/providers/employers/leavePolicies/{leavePolicyId}/wagebasedleave',
      tags: ['Leave policy'],
      summary: 'Create a wage based leave record',
      description:
        '__Activity name :__ PostWageBasedLeaveByLeavePolicyId\n\nAdd a wage based leave \n',
      successStatus: 201,
    })
    .input(z.object({ leavePolicyId: z.uuid() })),
  getProvidersEmployersLeavePoliciesLeavePolicyIdYearsofservicebasedleave: oc
    .route({
      method: 'GET',
      path: '/providers/employers/leavePolicies/{leavePolicyId}/yearsofservicebasedleave',
      tags: ['Leave policy'],
      summary: 'years of service based leave',
      description:
        '__Activity name :__ GetYearsOfServiceBasedLeaveByLeavePolicyId <br/>  <br/>  Returns the years of service based leave for the given leave policy.\n',
    })
    .input(
      z.object({
        leavePolicyId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersLeavePoliciesLeavePolicyIdYearsofservicebasedleave: oc
    .route({
      method: 'POST',
      path: '/providers/employers/leavePolicies/{leavePolicyId}/yearsofservicebasedleave',
      tags: ['Leave policy'],
      summary: 'Create a years of service based leave record',
      description:
        '__Activity name :__ PostYearsOfServiceBasedLeaveByLeavePolicyId\n\nAdd a years of service based leave \n',
      successStatus: 201,
    })
    .input(z.object({ leavePolicyId: z.uuid() })),
  getProvidersEmployersLeavepoliciesLeavePolicyIdEmployments: oc
    .route({
      method: 'GET',
      path: '/providers/employers/leavepolicies/{leavePolicyId}/employments',
      tags: ['Leave policy and employment links'],
      summary: 'Get list of linked employments for the leave policy',
      description:
        '__Activity name:__ GetEmploymentsByLeavePolicyId\nGet the list of employments that are linked for this leave policy.\nWhen a leave policy and an employment are linked, that means the employment will be provided with leave based on the policy.\n',
    })
    .input(
      z.object({
        leavePolicyId: z.uuid(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  patchProvidersEmployersLeavepoliciesLeavePolicyIdEmployments: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/leavepolicies/{leavePolicyId}/employments',
      tags: ['Leave policy and employment links'],
      summary: 'Create or delete multiple linked employments for the leave policy',
      description:
        "__Activity name:__ PatchEmploymentsByLeavePolicyId\nThis endpoint enables the user to create or delete multiple 'linkages' with one call. This is mostly useful updating a larger number of employments for the given leave policy.\n",
    })
    .input(z.object({ leavePolicyId: z.uuid() })),
  getProvidersEmployersMinimized: oc
    .route({
      method: 'GET',
      path: '/providers/employers/minimized',
      tags: ['Employer'],
      summary: 'List of employers with fewer fields for performance reasons',
      description:
        '__Activity name :__ GetEmployersMinimizedByUser\n\nGet a list of all employers accessible to the current user.  With this endpoint we introduced the "Minimized" resource which contains fewer fields then `/providers/employers`. This version should increase performance when requesting employments for large employers.\n',
    })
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersNotesNoteId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/notes/{noteId}',
      tags: ['Employer notes'],
      summary: 'Details of an employer note',
      description: '__Activity name :__ GetEmployerNoteByNoteId\n\nGet the details of a note\n',
    })
    .input(
      z.object({
        noteId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersNotesNoteId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/notes/{noteId}',
      tags: ['Employer notes'],
      summary: 'Edit an employer note record',
      description:
        "__Activity name :__ PutEmployerNoteByNoteId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding ` / metadata ` to the PUT URL.\n",
    })
    .input(z.object({ noteId: z.uuid() })),
  deleteProvidersEmployersNotesNoteId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/notes/{noteId}',
      tags: ['Employer notes'],
      summary: 'Delete an employer note record',
      description:
        '__Activity name :__ DeleteEmployerNoteByNoteId\n\nDelete an existing note record\n',
    })
    .input(z.object({ noteId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  patchProvidersEmployersNotifications: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/notifications',
      tags: ['Notification'],
      summary: 'Mark one or more notifications as read.',
      description:
        '__Activity name :__ PatchNotificationsByEmployerId\n\nMark notifications as read\n',
    })
    .input(
      z.array(
        z.object({
          action: z
            .literal('markAsRead')
            .meta({ description: 'The action to perform on the notification', readOnly: false }),
          id: z
            .uuid()
            .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .meta({
              description: 'The unique identifier of an object (GUID/UUID)',
              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
              readOnly: false,
            }),
        }),
      ),
    ),
  patchProvidersEmployersPayrollAdministrationsPayrollAdministrationIdMdvNotifications: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/payrollAdministrations/{payrollAdministrationId}/mdvNotifications',
      tags: ['Mdv notifications'],
      summary: 'MDV notifications',
      description:
        '__Activity name :__ PatchMdvNotificationsByPayrollAdministrationId\n\nMdv notifications\n',
    })
    .input(z.object({ payrollAdministrationId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsApgpensiondeclarationsApgPensionDeclarationId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/apgpensiondeclarations/{apgPensionDeclarationId}',
      tags: ['Apg pension declaration'],
      summary: 'Detail APG pension declaration for an administration',
      description:
        '__Activity name :__ GetApgPensionDeclarationByApgPensionDeclarationId\n\n\nDetails of APG pension declaration\n',
    })
    .input(
      z.object({
        apgPensionDeclarationId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  patchProvidersEmployersPayrolladministrationsApgpensiondeclarationsApgPensionDeclarationId: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/payrolladministrations/apgpensiondeclarations/{apgPensionDeclarationId}',
      tags: ['Apg pension declaration'],
      summary: 'Change the status of a apg pension declaration',
      description:
        '__Activity name :__ PatchApgPensionDeclarationByApgPensionDeclarationId\n\n\nThis endpoints changes the status of the Apg pensiondeclaration based on the provided action.\n',
    })
    .input(
      z.object({
        apgPensionDeclarationId: z.string(),
        action: z
          .enum(['confirm', 'cancel'])
          .meta({
            description: 'The action to perform on the apg pensiondeclaration',
            readOnly: false,
          }),
      }),
    ),
  getProvidersEmployersPayrolladministrationsApgpensiondeclarationsApgPensionDeclarationIdMessage:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/payrolladministrations/apgpensiondeclarations/{apgPensionDeclarationId}/message',
        tags: ['Apg pension declaration'],
        summary: 'Download the message of a of an APG pension declaration',
        description:
          '__Activity name :__ GetMessageByApgPensionDeclarationId  \n\n\nDownload the message of the APG pension declaration (pensioenaangiftebericht) in xml. Please note that this does NOT refer to the response message, but to the initial message i.e. pensioenaangiftebericht.\n',
      })
      .input(z.object({ apgPensionDeclarationId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsApgpensiondeclarationsApgPensionDeclarationIdOverview:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/payrolladministrations/apgpensiondeclarations/{apgPensionDeclarationId}/overview',
        tags: ['Apg pension declaration'],
        summary: 'Download the overview report of an APG pension declaration',
        description:
          '__Activity name :__ GetOverviewByApgPensionDeclarationId\n\n\nDownload the APG pension declaration overiew\n',
      })
      .input(z.object({ apgPensionDeclarationId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsJournalrunsJournalrunId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/journalruns/{journalrunId}',
      tags: ['Journal run'],
      summary: 'Details of a journal run',
      description:
        '__Activity name :__ GetJournalRunByJournalRunId\n\nReturns the details of a journal run. </br>\n',
    })
    .input(z.object({ journalrunId: z.uuid() })),
  patchProvidersEmployersPayrolladministrationsJournalrunsJournalrunId: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/payrolladministrations/journalruns/{journalrunId}',
      tags: ['Journal run'],
      summary: 'Change the status of a journal run',
      description:
        "__Activity name :__ PatchJournalRunByJournalRunId\n\nUpdate the status of a journal run\n* Action 'markAsSuccessfullyExported'; will change the status of the journal run to 'exported'. Please note this action will not perform an actual export, but simply allows the user the manage status to match their actualities.</br>\n* Action 'MarkAsProcessingFailed'; will change the status of the journal run to 'export failed'. Please note this action will not perform an actual export, but simply allows the user the manage status to match their actualities.\n",
    })
    .input(z.object({ journalrunId: z.uuid() })),
  postProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdDownload: oc
    .route({
      method: 'POST',
      path: '/providers/employers/payrolladministrations/journalruns/{journalrunId}/download',
      tags: ['Journal run'],
      summary: 'Download the journal run',
      description:
        '__Activity name :__ PostDownloadJournalRunExportByJournalRunId\n\nDownload a journal run to a journal application. Use the defaults and metadata to acquire the journal application settings.\n',
    })
    .input(z.object({ journalrunId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdErrors: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/journalruns/{journalrunId}/errors',
      tags: ['Journal run'],
      summary: 'Errors of a journal run',
      description:
        '__Activity name :__ GetJournalRunErrorsByJournalRunId\n\nErrors that occured while processing the journalrun can be obtained via this endpoint.\n',
    })
    .input(z.object({ journalrunId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdExportAuditTrail: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/journalruns/{journalrunId}/exportAuditTrail',
      tags: ['Journal run'],
      summary: 'List export attempts for a journal run',
      description:
        '__Activity name :__ GetJournalRunExportAuditTrailByJournalRunId\n\nReturns the export audit trail for a journal run\n',
    })
    .input(
      z.object({
        journalrunId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdResults: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/journalruns/{journalrunId}/results',
      tags: ['Journal run results'],
      summary: 'Get journal results for a journal run',
      description:
        '__Activity name :__ GetJournalRunResultsByJournalRunId\n\nReturns the journal run results for the journal run. Journal runs with journalRunStatus = 0,1,2,3 dont have results and this endpoint will return an error if called for a journal run with that status.\n',
    })
    .input(z.object({ journalrunId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdRunoverview: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/journalruns/{journalrunId}/runoverview',
      tags: ['Journal run overview'],
      summary: 'Get journal run overview for a journal run',
      description:
        '__Activity name :__ GetRunOverviewByJournalRunId\n\nReturns the journal run overview in csv for the journal run. Journal runs with journalRunStatus = 0,1,2,3 dont have results and this endpoint will return an error if called for a journal run with that status.\n',
    })
    .input(
      z.object({
        journalrunId: z.uuid(),
        reportJournalNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportVoucherNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportDescription: z.string().exactOptional(),
        reportYear: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportPeriodNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportDate: z.iso.date(),
      }),
    ),
  getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdRunoverviewperemployment: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/journalruns/{journalrunId}/runoverviewperemployment',
      tags: ['Journal run overview'],
      summary: 'Get journal run overview per employment for a journal run',
      description:
        '__Activity name :__ GetRunOverviewPerEmploymentByJournalRunId\n\nReturns the journal run overview in csv for the journal run. Journal runs with journalRunStatus = 0,1,2,3 dont have results and this endpoint will return an error if called for a journal run with that status.\n',
    })
    .input(
      z.object({
        journalrunId: z.uuid(),
        reportJournalNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportVoucherNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportDescription: z.string().exactOptional(),
        reportYear: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportPeriodNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportDate: z.iso.date(),
      }),
    ),
  postProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdSend: oc
    .route({
      method: 'POST',
      path: '/providers/employers/payrolladministrations/journalruns/{journalrunId}/send',
      tags: ['Journal run'],
      summary: 'Send the journal run',
      description:
        '__Activity name :__ PostSendJournalRunExportByJournalRunId\n\nSend a journal run to a journal application. Use the defaults and metadata to acquire the journal application settings. The defaults endpoint contains values for all required fields. \n\nThere are two metadata endpoints: \n\n- /journalruns/{journalrunId}/send/metadata\n\n- /journalruns/{journalrunId}/send/metadata/accountId/{accountId}\n',
    })
    .input(z.object({ journalrunId: z.uuid() })),
  patchProvidersEmployersPayrolladministrationsPayrollruns: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/payrolladministrations/payrollruns',
      tags: ['Review payroll run'],
      summary: 'Change the status of payrollruns',
      description:
        '__Activity name :__ PatchPayrollrunsByPayrollRunIds\n\nThis action may only be performed succesfully of the following requirements are met;\n* The payroll run is ready for approval (status 1)\n\nUpdate the status of one or more payrollruns\n',
    })
    .input(
      z.array(
        z.object({
          action: z
            .enum(['confirm', 'cancel'])
            .meta({ description: 'The action to perform on the payroll run', readOnly: false }),
          id: z
            .uuid()
            .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .meta({
              description: 'The unique identifier (GUID/UUID) of the payroll run.',
              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
              readOnly: false,
            }),
        }),
      ),
    ),
  getProvidersEmployersPayrolladministrationsPayrollrunsNotesNoteId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrollruns/notes/{noteId}',
      tags: ['Payroll run notes'],
      summary: 'Details of a payroll run note',
      description: '__Activity name :__ GetPayrollRunNoteByNoteId\n\nGet the details of a note\n',
    })
    .input(
      z.object({
        noteId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersPayrolladministrationsPayrollrunsNotesNoteId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/payrolladministrations/payrollruns/notes/{noteId}',
      tags: ['Payroll run notes'],
      summary: 'Edit a payroll run note record',
      description:
        "__Activity name :__ PutPayrollRunNoteByNoteId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding ` / metadata ` to the PUT URL.\n",
    })
    .input(z.object({ noteId: z.uuid() })),
  deleteProvidersEmployersPayrolladministrationsPayrollrunsNotesNoteId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/payrolladministrations/payrollruns/notes/{noteId}',
      tags: ['Payroll run notes'],
      summary: 'Delete a payroll run note record',
      description:
        '__Activity name :__ DeletePayrollRunNoteByNoteId\n\nDelete an existing note record\n',
    })
    .input(z.object({ noteId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersPayrolladministrationsPayrollrunsSepafilesSepafileId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrollruns/sepafiles/{sepafileId}',
      tags: ['Payroll run downloads'],
      summary: 'Download a SEPA file',
      description:
        '__Activity name :__ GetSepaFileBySepaFileId\n\nReturns the specified SEPA payments file as a XML file.',
    })
    .input(
      z.object({
        sepafileId: z.uuid(),
        paymentType: z.enum(['Other', 'Salary']).default('Salary').exactOptional(),
        batchBooking: z
          .enum(['BtchBookgExclude', 'BtchBookgTrue', 'BtchBookgFalse'])
          .default('BtchBookgExclude')
          .exactOptional(),
        requestedExecutionDate: z.iso.date(),
      }),
    ),
  getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrollruns/{payrollrunId}',
      tags: ['Payroll run'],
      summary: 'Details of a payrollrun',
      description:
        '__Activity name :__ GetPayrollRunByPayrollRunId\n\nGet the details of a single payrollrun\n',
    })
    .input(z.object({ payrollrunId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdBalanceSheet: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrollruns/{payrollrunId}/BalanceSheet',
      tags: ['Payroll run downloads'],
      summary: 'Get payroll run balance sheet',
      description:
        '__Activity name :__ GetPayrollRunBalanceSheetByPayrollRunId\n\nThis endpoint returns per payroll components, marked as relevant for the general ledge (balance sheet), the sum of the values.\n\nIf for the given payroll period of the payroll run a "journal profile" is configured the endpoint also returns the ledger account and costcenter/costunit linked to the given payroll component in the "journal profile"\n',
    })
    .input(z.object({ payrollrunId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdDefaultset: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrollruns/{payrollrunId}/defaultset',
      tags: ['Payroll run downloads'],
      summary: 'Download the default set of downloads for a payroll run',
      description:
        'Returns the default set of downloads for the payroll run as a PDF file. The default set of downloads can be defined by the user.\n',
    })
    .input(z.object({ payrollrunId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdErrorsandwarnings: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrollruns/{payrollrunId}/errorsandwarnings',
      tags: ['Payroll run downloads'],
      summary: 'Download errors and warnings for a payroll run',
      description:
        '__Activity name :__ GetErrorsAndWarningsByPayrollRunId\n\nReturns an overview of errors and warnings that occurred during the payroll run as a PDF file.\n',
    })
    .input(z.object({ payrollrunId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdJournalentriesperdistributionunitoverviews:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/payrolladministrations/payrollruns/{payrollrunId}/journalentriesperdistributionunitoverviews',
        tags: ['Payroll run downloads'],
        summary: 'Download the journal entries by distribution Unit.',
        description:
          '__Activity name :__ GetJournalEntriesPerDistributionUnitOverviewsByPayrollRunId\n\nReturns the journal entries by distribution Unit for a payroll run as a PDF file.\n',
      })
      .input(z.object({ payrollrunId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdNotes: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrollruns/{payrollrunId}/notes',
      tags: ['Payroll run notes'],
      summary: 'Get a list of notes for a payroll run.',
      description:
        '__Activity name :__ GetPayrollRunNotesByPayrollRunId\n\nGet a list of notes, available for the user, for the payroll run. \n',
    })
    .input(
      z.object({
        payrollrunId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdNotes: oc
    .route({
      method: 'POST',
      path: '/providers/employers/payrolladministrations/payrollruns/{payrollrunId}/notes',
      tags: ['Payroll run notes'],
      summary: 'Add a note for a payroll run',
      description:
        "__Activity name :__ PostPayrollRunNoteByPayrollRunId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\n__Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ payrollrunId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdPaymentoverviews: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrollruns/{payrollrunId}/paymentoverviews',
      tags: ['Payroll run downloads'],
      summary: 'Download payment overviews for a payroll run',
      description:
        '__Activity name :__ GetPaymentOverviewsByPayrollRunId\n\nReturns payment overviews for a payroll run as a PDF file. By default the payment overview 1 is returned.\n',
    })
    .input(z.object({ payrollrunId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdPayrollcontrolregister: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrollruns/{payrollrunId}/payrollcontrolregister',
      tags: ['Payroll run downloads'],
      summary: 'Download payroll control register for a payroll run',
      description:
        '__Activity name :__ GetPayrollControlRegisterByPayrollRunId\n\nReturns payroll control register for a payroll run as a PDF file.\n',
    })
    .input(z.object({ payrollrunId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdPayslips: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrollruns/{payrollrunId}/payslips',
      tags: ['Payroll run downloads'],
      summary: 'Download payslips for a payroll run',
      description:
        '__Activity name :__ GetPayslipsByPayrollRunId\n\n\nReturns the payslips for a payroll run as a PDF file. By default the payslips are sorted by `employeeNumber`.\n',
    })
    .input(z.object({ payrollrunId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdResults: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrollruns/{payrollrunId}/results',
      tags: ['Payroll run results'],
      summary: 'Get results for a payroll run',
      description:
        '__Activity name :__ GetPayrollRunResultsByPayrollRunId  \n\nReturns the results for the payroll run\n',
    })
    .input(z.object({ payrollrunId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdRunoverviews: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrollruns/{payrollrunId}/runoverviews',
      tags: ['Payroll run downloads'],
      summary: 'Download run overviews for a payroll run',
      description:
        '__Activity name :__ GetRunOverviewsByPayrollRunId\n\nReturns run overviews for a payroll run as a PDF file.\n',
    })
    .input(z.object({ payrollrunId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdSepafiles: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrollruns/{payrollrunId}/sepafiles',
      tags: ['Payroll run downloads'],
      summary: 'Get a list of SEPA files for a payroll run',
      description:
        '__Activity name :__ GetSepaFilesByPayrollRunId\n\nReturns the SEPA file(s) for the specified payroll run.',
    })
    .input(z.object({ payrollrunId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdTotalsepafile: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrollruns/{payrollrunId}/totalsepafile',
      tags: ['Payroll run downloads'],
      summary: 'Download a total SEPA file',
      description:
        '__Activity name :__ GetTotalSepaFileByPayrollRunId\n\nReturns the total SEPA payments file as a XML file. This file contains the payments of all the available SEPA payment files available for the specified payroll run.',
    })
    .input(
      z.object({
        payrollrunId: z.uuid(),
        paymentType: z.enum(['Other', 'Salary']).default('Salary').exactOptional(),
        batchBooking: z
          .enum(['BtchBookgExclude', 'BtchBookgTrue', 'BtchBookgFalse'])
          .default('BtchBookgExclude')
          .exactOptional(),
        requestedExecutionDate: z.iso.date(),
      }),
    ),
  postProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdUndo: oc
    .route({
      method: 'POST',
      path: '/providers/employers/payrolladministrations/payrollruns/{payrollrunId}/undo',
      tags: ['Undo payroll run'],
      summary: 'Undo payroll run (verwijderen loonrun)',
      description:
        "__Activity name :__ UndoPayrollRunByPayrollRunId This is a controller endpoint to perform an action.\n\nIn the older Loket GUI this specific action is referred to as 'Verwijderen loonrun' If this action is performed succesfully then the payroll run will be 'deleted' in the sense that its results will be undone. Please note that situations where an approved payroll run would have to be 'undone' should be generally be avoided. Preferably any mistakes or consistencies should be picked out at an earlier stage in the payroll process.\n\nThis action may only be performed succesfully of the following requirements are met;\n\n* The payroll run is the very last payroll run that has been approved within this payroll administration\n* It is not possible to undo a  payroll run if there is currently a payroll run with status 0  (to be processed) or 1 (awaiting approval) within the payroll administation.\n* Additionally, no related (external) information should still be present for the given payroll run. This will be validated by the endpoint.\n\n__Metadata :__  No metadata endpoint available for this controller endpoint.\n\n__Defaults :__ No defaults endpoint available for this controller endpoint.",
      successStatus: 201,
    })
    .input(z.object({ payrollrunId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdWagesheets: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrollruns/{payrollrunId}/wagesheets',
      tags: ['Payroll run downloads'],
      summary: 'Download wage sheets for a payroll run',
      description:
        '__Activity name :__ GetWageSheetsByPayrollRunId\n\nReturns the wage sheets for a payroll run as a PDF file or XLSX file. By default the wage sheets contain information on both the employer and the employees.\n',
    })
    .input(z.object({ payrollrunId: z.uuid() })),
  patchProvidersEmployersPayrolladministrationsPayrolltaxreturns: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/payrolladministrations/payrolltaxreturns',
      tags: ['Payroll tax return'],
      summary: 'Change the status of payroll tax returns',
      description:
        '__Activity name :__ PatchPayrollTaxReturnsByPayrollTaxReturnIds\n\nThis endpoints changes the status of the list of the payroll tax returns provided in the request body based on the provided action.\n',
    })
    .input(
      z.array(
        z.object({
          action: z
            .enum(['confirm', 'cancel'])
            .meta({
              description: 'The action to perform on the payroll tax return',
              readOnly: false,
            }),
          id: z
            .uuid()
            .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .meta({
              description: 'The unique identifier of an object (GUID/UUID)',
              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
              readOnly: false,
            }),
        }),
      ),
    ),
  patchProvidersEmployersPayrolladministrationsPayrolltaxreturnsMessageReference: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/payrolladministrations/payrolltaxreturns/{messageReference}',
      tags: ['Payroll tax return by message reference'],
      summary: 'Change the status of payroll tax returns',
      description:
        '__Activity name :__ PatchPayrollTaxReturnByMessageReference\n\nThis endpoints changes the status of the payroll tax returns provided in the path parameters based on the provided action.\n\nFunctionally, this endpoint is very similar to PatchPayrollTaxReturnsByPayrollTaxReturnIds endpoint,  however this endpoint takes the messageReference (NL: BERICHTKENMERK) as path id. Instead of payrollTaxReturnId (GUID). AND, in contrast, this endpoint is a SINGLE PATCH endpoint which consumes a path id.  \n',
    })
    .input(
      z.object({
        messageReference: z.string(),
        action: z
          .enum(['confirm', 'cancel'])
          .meta({
            description: 'The action to perform on the payroll tax return',
            readOnly: false,
          }),
      }),
    ),
  postProvidersEmployersPayrolladministrationsPayrolltaxreturnsMessageReferenceSendresponsemessagebymessagereference:
    oc
      .route({
        method: 'POST',
        path: '/providers/employers/payrolladministrations/payrolltaxreturns/{messageReference}/sendresponsemessagebymessagereference',
        tags: ['Payroll tax return by message reference'],
        summary: 'Send the response message for the payroll tax return',
        description:
          '__Activity name :__ PostSendResponseMessageByMessageReference\n\nThis endpoint is identical to PostSendResponseMessageByPayrollTaxReturnId endpoint,  however this endpoint takes the messageReference (NL: BERICHTKENMERK) as path id. Instead of payrollTaxReturnId (GUID).  \n',
        successStatus: 202,
      })
      .input(
        z.object({
          messageReference: z.string(),
          responseMessageFile: z
            .string()
            .meta({
              description: 'base64 encoded xml file of the response message',
              examples: [
                'PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iSVNPLTg4NTktMSI/Pgo8UmVzcG9uc2VtZXNzYWdlIHZlcnNpb249IjIwMDYuMSI+Cgk8SWRlbnRpZmljYXRpb24+CgkJPE1lc3NhZ2VJZD5BLWVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWQ+CgkJPFJlZmVyc1RvTWVzc2FnZUlkPlZTUDAwMTAwMTE4MzcyMkwwNDAwMDAwMTIwMTIzNDwvUmVmZXJzVG9NZXNzYWdlSWQ+CgkJPE1lc3NhZ2VJZEJkPmVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWRCZD4KCQk8RGF0dW1UaWpkT250dmFuZ3N0PjIwMjAtMDEtMThUMTY6MDY6MzlaPC9EYXR1bVRpamRPbnR2YW5nc3Q+CgkJPFJlc3BvbnNlVHlwZT5hY2tub3dsZWRnZW1lbnQ8L1Jlc3BvbnNlVHlwZT4KCTwvSWRlbnRpZmljYXRpb24+CjwvUmVzcG9uc2VtZXNzYWdlPgo',
              ],
              readOnly: false,
            })
            .exactOptional(),
        }),
      ),
  getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrolltaxreturns/{payrolltaxreturnId}',
      tags: ['Payroll tax return'],
      summary: 'Details of a tax return for an administration',
      description:
        '__Activity name :__ GetPayrollTaxReturnByPayrollTaxReturnId\n\nThe details of a tax return for an administration\n',
    })
    .input(z.object({ payrolltaxreturnId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdIdeal: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrolltaxreturns/{payrolltaxreturnId}/ideal',
      tags: ['Payroll tax return'],
      summary: 'Pay payroll taxes using IDEAL',
      description:
        '__Activity name :__ GetIdealUrlByPayrollTaxReturnId\n\nGet URL which allows the user to pay payroll taxes via IDEAL\n',
    })
    .input(z.object({ payrolltaxreturnId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdIdealPaymentStatus:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/payrolladministrations/payrolltaxreturns/{payrolltaxreturnId}/idealPaymentStatus',
        tags: ['Payroll tax return'],
        summary: 'Get the status of the IDEAL payment',
        description:
          '__Activity name :__ GetIdealPaymentStatusByPayrollTaxReturnId\n\nGet the status of the IDEAL payment\n',
      })
      .input(z.object({ payrolltaxreturnId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdMessage: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrolltaxreturns/{payrolltaxreturnId}/message',
      tags: ['Payroll tax return downloads'],
      summary: 'Download the message of a payroll tax return',
      description:
        '__Activity name :__ GetMessageByPayrollTaxReturnId   \n\nDownload the message of the payroll tax return (loonaangiftebericht) in xml. Please note that this does NOT refer to the response message, but to the initial message i.e. loonaangiftebericht.\n',
    })
    .input(z.object({ payrolltaxreturnId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdOverview: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/payrolltaxreturns/{payrolltaxreturnId}/overview',
      tags: ['Payroll tax return downloads'],
      summary: 'Download the overview report of a payroll tax return',
      description:
        '__Activity name :__ GetOverviewByPayrollTaxReturnId\n\nDownload the payroll tax return overiew\n',
    })
    .input(z.object({ payrolltaxreturnId: z.uuid() })),
  postProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdSendresponsemessage:
    oc
      .route({
        method: 'POST',
        path: '/providers/employers/payrolladministrations/payrolltaxreturns/{payrolltaxreturnId}/sendresponsemessage',
        tags: ['Payroll tax return response message'],
        summary: 'Send the response message for the payroll tax return',
        description:
          '__Activity name :__ PostSendResponseMessageByPayrollTaxReturnId\n\nSend the response message of the payroll tax return (loonaangifte) that was received from the Belastingdienst,  to Loket.nl . \nThis is ONLY applicable for the limited group of parties that send and receive the payroll tax return themselves to the Belastingdienst. For the purposes of having those results visible in Loket the corresponding response message can be send to Loket via this endpoint.\n\nWhat this endpoint does is the following:\n* It will receive the xml response message. For the schema (XSD) of this xml response message we refer to the documentation by the Belastingdienst itself\n* A set of input validations will be performed.\n* If those steps are succesful the xml response message will placed in a designated directory. Where it will be picked up for final processing by a proces that runs about every 15 minutes\n* In other words; the result of this action will NOT be immediately visible\n',
        successStatus: 202,
      })
      .input(
        z.object({
          payrolltaxreturnId: z.uuid(),
          responseMessageFile: z
            .string()
            .meta({
              description: 'base64 encoded xml file of the response message',
              examples: [
                'PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iSVNPLTg4NTktMSI/Pgo8UmVzcG9uc2VtZXNzYWdlIHZlcnNpb249IjIwMDYuMSI+Cgk8SWRlbnRpZmljYXRpb24+CgkJPE1lc3NhZ2VJZD5BLWVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWQ+CgkJPFJlZmVyc1RvTWVzc2FnZUlkPlZTUDAwMTAwMTE4MzcyMkwwNDAwMDAwMTIwMTIzNDwvUmVmZXJzVG9NZXNzYWdlSWQ+CgkJPE1lc3NhZ2VJZEJkPmVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWRCZD4KCQk8RGF0dW1UaWpkT250dmFuZ3N0PjIwMjAtMDEtMThUMTY6MDY6MzlaPC9EYXR1bVRpamRPbnR2YW5nc3Q+CgkJPFJlc3BvbnNlVHlwZT5hY2tub3dsZWRnZW1lbnQ8L1Jlc3BvbnNlVHlwZT4KCTwvSWRlbnRpZmljYXRpb24+CjwvUmVzcG9uc2VtZXNzYWdlPgo',
              ],
              readOnly: false,
            })
            .exactOptional(),
        }),
      ),
  getProvidersEmployersPayrolladministrationsUpapensiondeclarationsUpaPensionDeclarationId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/upapensiondeclarations/{upaPensionDeclarationId}',
      tags: ['Upa pension declaration'],
      summary: 'Detail UPA pension declaration',
      description:
        '__Activity name :__ GetUpaPensionDeclarationByUpaPensionDeclarationId\n\nDetails of UPA pension declaration\n',
    })
    .input(
      z.object({
        upaPensionDeclarationId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  patchProvidersEmployersPayrolladministrationsUpapensiondeclarationsUpaPensionDeclarationId: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/payrolladministrations/upapensiondeclarations/{upaPensionDeclarationId}',
      tags: ['Upa pension declaration'],
      summary: 'Change the status of a upa pension declaration',
      description:
        '__Activity name :__ PatchUpaPensionDeclarationByUpaPensionDeclarationId\n\nThis endpoints changes the status of the Upa pensiondeclaration based on the provided action.\n',
    })
    .input(
      z.object({
        upaPensionDeclarationId: z.string(),
        action: z
          .enum(['confirm', 'cancel'])
          .meta({
            description: 'The action to perform on the upa pensiondeclaration',
            readOnly: false,
          }),
      }),
    ),
  getProvidersEmployersPayrolladministrationsUpapensiondeclarationsUpaPensionDeclarationIdMessage:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/payrolladministrations/upapensiondeclarations/{upaPensionDeclarationId}/message',
        tags: ['Upa pension declaration'],
        summary: 'Download the message of a of an UPA pension declaration',
        description:
          '__Activity name :__ GetMessageByUpaPensionDeclarationId  \n\nDownload the message of the UPA pension declaration (pensioenaangiftebericht) in xml. Please note that this does NOT refer to the response message, but to the initial message i.e. pensioenaangiftebericht.\n',
      })
      .input(z.object({ upaPensionDeclarationId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAccumulatedbasicjournalresultsreport:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/accumulatedbasicjournalresultsreport',
        tags: ['Payroll administration reports'],
        summary: 'Download accumulated basic journal results report',
        description:
          '__Activity name :__ GetAccumulatedBasicJournalResultsReportByPayrollAdministrationId\n\nAcquire accumulated basic journal results reports (cumulatief journaal niet-verdicht en verdicht) at the payroll administration level. Currently this endpoint supports following report types to be requested:\n_Please note: this endpoint may only be used to acquire a report in the pdf-type format_ \n',
      })
      .input(
        z.object({
          payrollAdministrationId: z.uuid(),
          reportType: z.enum(['nonAggregated', 'aggregatedPerGeneralLedgerAccount']),
          groupingType: z.enum([
            'perPeriod',
            'perDistributionUnit',
            'perPeriodPerDistributionUnit',
          ]),
          startPeriod: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
          endPeriod: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
        }),
      ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAccumulationsandbalancesreport:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/accumulationsandbalancesreport',
        tags: ['Payroll administration reports'],
        summary: 'Download accumulations and balances reports',
        description:
          '__Activity name :__ GetAccumulationsAndBalancesReportByPayrollAdministrationId\n\nAcquire the reports for either accumulations or balances at the payroll administration level. Currently this endpoint supports following report types to be requested:\n* baseForCalculationBalancesAtStartOfYear (grondslag begin jaar)\n\n* leaveBalancesAtStartOfYear (verlof begin jaar)\n\n* leaveAccrualWithinYear (opbouw verlof ulsa)\n',
      })
      .input(
        z.object({
          payrollAdministrationId: z.uuid(),
          reportType: z.enum([
            'baseForCalculationBalancesAtStartOfYear',
            'leaveBalancesAtStartOfYear',
            'leaveAccrualWithinYear',
          ]),
          reportYear: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          includeEmploymentsThatEndedBeforeStartOfTheYear: z.stringbool().exactOptional(),
        }),
      ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAnnualpayrolltaxreturnreport: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/annualpayrolltaxreturnreport',
      tags: ['Payroll administration reports'],
      summary: 'Download annual payroll tax return report',
      description:
        '__Activity name :__ GetAnnualPayrollTaxReturnReportByPayrollAdministrationId\n\nAcquire the annual payroll tax return report (jaaroverzicht loongaangiftestaat) on payroll administration level, as generated by the reporting service.\n\n_Please note: this endpoint may only be used to acquire a report in the pdf-type format_ \n',
    })
    .input(
      z.object({
        payrollAdministrationId: z.uuid(),
        reportYear: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAnnualwagesheetreport: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/annualwagesheetreport',
      tags: ['Payroll administration reports'],
      summary: 'Download annual wage sheet report',
      description:
        '__Activity name :__ GetAnnualWagesheetReportByPayrollAdministrationId\n\nAcquire the annual wage sheet report (verzamelloonstaat) on payroll administration level, as generated by the reporting service.\n\n__Note: __ For the querystring parameters take note of the following logic either reportYear has a value or start and endperiod have a value\n',
    })
    .input(
      z.object({
        payrollAdministrationId: z.uuid(),
        reportYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        endPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdApgpensiondeclarations: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/apgpensiondeclarations',
      tags: ['Apg pension declaration'],
      summary: 'List of APG pension declarations for an administration',
      description:
        '__Activity name :__ GetApgPensionDeclarationsByPayrollAdministrationId\n\n\nA list of APG pension declarations for an administration\n',
    })
    .input(
      z.object({
        payrollAdministrationId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersPayrolladministrationsPayrollAdministrationIdApgpensiondeclarationsInitiate:
    oc
      .route({
        method: 'POST',
        path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/apgpensiondeclarations/initiate',
        tags: ['Apg pension declaration'],
        summary: 'Initiate a APG pension declaration',
        description:
          '__Activity name :__ PostInitiateApgPensionDeclarationByPayrollAdministrationId\n\n\nInitiate the pension declaration for the next available period for the payrolladministration. Information about the next available periode can be obtained using the defaults endpoint (/defaults) \n',
        successStatus: 202,
        successDescription: 'Accepted',
      })
      .input(z.object({ payrollAdministrationId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAttachmentsofearningsreport: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/attachmentsofearningsreport',
      tags: ['Payroll administration reports'],
      summary: 'Download attachment of earnings report',
      description:
        '__Activity name :__ GetAttachmentsOfEarningsReportByPayrollAdministrationId\n\nDownload the attachment of earnings report for the administration\n',
    })
    .input(
      z.object({
        payrollAdministrationId: z.uuid(),
        reportYear: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAuditTrailPayrollPeriodData: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/auditTrail/PayrollPeriodData',
      tags: ['Audit trail'],
      summary: 'Get payroll period data audit trail',
      description:
        '__Activity name :__ GetPayrollPeriodDataAuditTrailByPayrollAdministrationId\n\nGet the audit trail for the payroll period data. \n',
    })
    .input(
      z.object({
        payrollAdministrationId: z.uuid(),
        startDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-01'] }),
        endDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-31'] }),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAvailablepayrollcomponentsets:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/availablepayrollcomponentsets',
        tags: ['Payroll component set'],
        summary: 'Available payroll component sets',
        description:
          '__Activity name :__ GetAvailablePayrollComponentSetsByPayrollAdministrationId\nGet the available payroll components sets that are available at this level.  A payroll component set defines a set of payroll components to be used as a sjabloon preventing the need for users to constatnly select the same set of payroll components. Payroll component set are commonly used when entering payroll period data (variabele gegevens) either for a single employment or for multiple employments (browser variabele gegevens). They are also used as a filter when exporting payroll run results.\n\nBoth at the provider level and payroll administration the user may define sets and which components it includes. This endpoint will return an aggregated view of the applicable sets and its corresponding component based on the defined sets at provider and administration level.\n',
      })
      .input(z.object({ payrollAdministrationId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdDeviatingpremiumswab: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/deviatingpremiumswab',
      tags: ['Payroll administration reports'],
      summary: 'Download WAB deviations report',
      description:
        '__Activity name :__ GetDeviatingPremiumsWabReportByPayrollAdministrationId\n\nThe percentage deviation between the contract hours and the actual standard hours to assess whether the low wab premium should be revised to the high wab premium.\n',
    })
    .input(
      z.object({
        payrollAdministrationId: z.uuid(),
        reportYear: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdEmploymentPayrollDataAuditTrail:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/employmentPayrollDataAuditTrail',
        tags: ['Audit trail payroll run'],
        summary: 'Download the audit trail for the employment payroll data',
        description:
          '__Activity name :__ GetEmploymentPayrollDataAuditTrailByPayrollAdministrationId\n\nReturns the changes that were made in the payroll data for the employments. \n\nThis includes resources such as (allmost all payroll related resources except `payroll period data` which has its own audit trail download):\n- Wage\n- Working hours\n- Bennefits and deductions\n- Employment\n- Fiscal properties\n- Organizational entity',
      })
      .input(
        z.object({
          payrollAdministrationId: z.uuid(),
          startDate: z
            .string()
            .regex(/date/)
            .meta({ examples: ['2020-08-01'] }),
          endDate: z
            .string()
            .regex(/date/)
            .meta({ examples: ['2020-08-31'] }),
        }),
      ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdJournalruns: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/journalruns',
      tags: ['Journal run'],
      summary: 'List of journal runs for an administration',
      description:
        '__Activity name :__ GetJournalRunsByPayrollAdministrationId\n\nReturns the journal runs for a payroll administration.\n',
    })
    .input(
      z.object({
        payrollAdministrationId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersPayrolladministrationsPayrollAdministrationIdJournalrunsInitiate: oc
    .route({
      method: 'POST',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/journalruns/initiate',
      tags: ['Journal run'],
      summary: 'Initiate journal run (journaliseren)',
      description:
        "__Activity name :__ PostInitiateJournalRunByPayrollAdministrationId This is a controller endpoint to perform an action.\n\nIn the older Loket GUI this specific action is referred to as 'journaliseren' If this action is performed succesfully the journal run will be created with status 0 and will be queud for processing. After the initiated run has been picked up and processed by the background process, then the status of the run will be changed accordingly.\n\nThis action may be performed for all payroll periods that are *available for the payroll administration* AND that meet one of the following requirements;\n* The payroll period is less then 7 years in the past\n* There is a journal profile configured for the given payroll period\n* There is an approved payroll run for the given payroll period that has no other journalruns except for failed or removed journalruns\n* All the payroll runs are processed in order so in order to start a journalrun the previous payrollrun (that should have a journalrun) has to have a succesfull journal run in order to start the next one\n\n__Metadata :__  No metadata endpoint available for this controller endpoint.\n\n__Defaults :__ Defaults endpoint is available for this controller endpoint by adding /defaults. Also, an endpoint is available to retrieve initiation values for a specific period.",
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(z.object({ payrollAdministrationId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollPeriodDataAuditTrail: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/payrollPeriodDataAuditTrail',
      tags: ['Audit trail'],
      summary: 'Download the audit trail for the payroll period data',
      description:
        '__Activity name :__ GetPayrollPeriodDataAuditTrailByPayrollAdministrationId\n\nReturns the changes that were made in the payroll period data from the given start up to and including the given end date.',
    })
    .input(
      z.object({
        payrollAdministrationId: z.uuid(),
        startDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-01'] }),
        endDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-31'] }),
      }),
    ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollPeriodsPayrollPeriodIdPayrollperioddata:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/payrollPeriods/{payrollPeriodId}/payrollperioddata',
        tags: ['Payroll period data on administration level'],
        summary: 'List of payroll period data on payroll administration level',
        description:
          '__Activity name :__ GetPayrollPeriodDataByPayrollAdministrationIdAndPayrollPeriodId\n\nGet a list of all payroll period data for all the active employment in the given payroll period for the give payroll administration. Payroll period data relates to a single payroll period.\n\nThis endpoint only returns objects for which the employment meets the filter settings set at the user level. Note that filter settings are set for a user <-> employer <-> client combination.\n\n__Metadata :__  Possible options for the query string parameters can be acquired (GET) via the `/metadata` endpoint.  The URI for this endpoint is `../providers/employers/payrolladministrations/{payrollAdministrationId}/payrollPeriods/payrollperioddata/metadata`.\n\n__Defaults :__ Default values for the query string parameters can be acquired via the `/defaults` endpoint.  The URI for this endpoint is `../providers/employers/payrolladministrations/{payrollAdministrationId}/payrollPeriods/payrollperioddata/defaults`.\n',
      })
      .input(
        z.object({
          payrollAdministrationId: z.uuid(),
          payrollPeriodId: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
          payslipType: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
          payrollComponentSet: z.uuid().exactOptional(),
          payrollComponentCategory: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .exactOptional(),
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
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .default(1)
            .meta({ examples: [2] })
            .exactOptional(),
          pageSize: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .default(250)
            .meta({ examples: [20] })
            .exactOptional(),
        }),
      ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrolladministrationsettingsreport:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/payrolladministrationsettingsreport',
        tags: ['Payroll administration reports'],
        summary: 'Download payroll administration configuration report',
        description:
          '__Activity name :__ GetPayrollAdministrationSettingsReportByPayrollAdministrationId\n\nAcquire the payroll administration configuration report (overzicht inrichting salarisverwerking) on payroll administration level for a year, as generated by the reporting service.\n\n_Please note: this endpoint may only be used to acquire a report in the pdf-type format_ \n',
      })
      .input(
        z.object({
          payrollAdministrationId: z.uuid(),
          reportYear: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        }),
      ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollcomponentsYearYear: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/payrollcomponents/year/{year}',
      tags: ['Payroll components'],
      summary: 'Payroll components',
      description:
        '__Activity name :__ GetPayrollComponentsByPayrollAdministrationIdAndYear\nGet the available payroll components for an administration. \n',
    })
    .input(
      z.object({
        payrollAdministrationId: z.uuid(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2018] }),
      }),
    ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiods: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/payrollperiods',
      tags: ['Payroll periods'],
      summary: 'List of all available payroll periods and runs',
      description:
        '__Activity name :__ GetPayrollPeriodsByPayrollAdministrationId\n\nReturns a list of all payroll periods available for the given payroll administration \n',
    })
    .input(z.object({ payrollAdministrationId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsCompare: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/payrollperiods/compare',
      tags: ['Payroll results'],
      summary: 'Get the results of the given payroll period and the one before',
      description:
        '__Activity name :__ GetComparePayrollPeriodsByPayrollAdministrationId  \n\nReturns the results of given payroll period and the one before so a comparison can be made. Currently only the components 260, 495, 257 are returned \n',
    })
    .input(
      z.object({
        payrollAdministrationId: z.uuid(),
        payrollPeriodId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  postProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsInitialise: oc
    .route({
      method: 'POST',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/payrollperiods/initialise',
      tags: ['Initialise Payroll Period'],
      summary: 'Initialise Payroll Period (automatische processen)',
      description:
        "__Activity name :__ PostInitialisePayrollPeriodByPayrollAdministrationId This is a controller endpoint to perform an action.\n\n\nIn the older Loket GUI this specific action is referred to as 'Automatische processen activeren'. If this action is performed for the chosen payroll period then certain calculations will be performed on the background. The execution depends on the input parameters and the payroll configuration in the given situation.\n\n\nThis action may be performed for all payroll periods that are available for the payroll administration AND that meet one of the following requirements;\n* Payroll periods for which an approved payroll run (status = 9) is available\n* The very first payroll period in time that does not yet have an approved payroll run(i.e. last payroll period with approved run + 1). Within each year, if available.\n\nIn practice, in many instances the second option will be most relevant. Please note that if the action is performed for a year that is not the current active year of payrolling, then the resulting changes may not be fully processed in regards to the full payroll process.\n\n\n__Metadata :__  No metadata endpoint available for this controller endpoint.\n\n__Defaults :__ Defaults endpoint is available for this controller endpoint.",
      successStatus: 201,
    })
    .input(z.object({ payrollAdministrationId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsMinimized: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/payrollperiods/minimized',
      tags: ['Payroll periods'],
      summary: 'List of all available payroll periods',
      description:
        '__Activity name :__ GetPayrollPeriodsMinimizedByPayrollAdministrationId\n\nReturns a list of all payroll periods available for the given payroll administration \n',
    })
    .input(z.object({ payrollAdministrationId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsPayrollPeriodIdPayrollresults:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/payrollperiods/{payrollPeriodId}/payrollresults',
        tags: ['Payroll results'],
        summary: 'Get payroll results for the given payroll period',
        description:
          "__Activity name :__ GetPayrollPeriodResultsByPayrollAdministrationIdAndPayrollPeriodId  \n  \n\nReturns the payroll results for the payroll period.\n\n__Note :__ This endpoint is related to the `GetPayrollRunResultsByPayrollRunId` endpoint.\nBoth endpoints return the same output just in a different way. This endpoint returns the current state of the payroll results for the given period where as `GetPayrollRunResultsByPayrollRunId` returns the payroll results for the given payroll run (a payroll run can contain payroll results for multiple payroll periods). It's posible for payroll results to be created after the end of the payroll period it zelf. For example, the payroll periode 01-2020 ends at 31-01-2020 (in case of a monthly payroll period) it is posible that the payroll run for period 07-2020 contains payroll results for the period 01-2020 due to a retroactivity change for that period. This change in the payroll run for payroll period 07-2020 would require the system to reaquire the results for period 01-2020 (as they changed).\n",
      })
      .input(
        z.object({
          payrollAdministrationId: z.uuid(),
          payrollPeriodId: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
          payrollComponents: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                ),
              ),
            )
            .meta({ examples: ['70,151,12'] })
            .exactOptional(),
          payrollComponentSet: z.uuid().exactOptional(),
        }),
      ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollprocessoverview: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/payrollprocessoverview',
      tags: ['Payroll administration process overview'],
      summary: 'Process Information about a payroll on administration level',
      description:
        '__Activity name :__ GetPayrollProcessOverviewByPayrollAdministrationId\n\nGet an overview of the status and possible actions for the specified period, including the preceding and subsequent period. The overview contains information about: payroll runs, payroll tax return and pension.\n__Metadata :__  Possible options for the query string parameters can be acquired (GET) via the `/metadata` endpoint.  The URI for this endpoint is `../providers/employers/payrolladministrations/{payrollAdministrationId}/payrollprocessoverview/metadata`.\n\n__Defaults :__ Default values for the query string parameters can be acquired via the `/defaults` endpoint.  The URI for this endpoint is `../providers/employers/payrolladministrations/{payrollAdministrationId}/payrollprocessoverview/defaults`.\n',
    })
    .input(
      z.object({
        payrollAdministrationId: z.uuid(),
        payrollPeriodIdStart: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        payrollPeriodIdEnd: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollruns: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/payrollruns',
      tags: ['Payroll run'],
      summary: 'List of payroll runs for an administration',
      description:
        '__Activity name :__ GetPayrollRunsByPayrollAdministrationId\n\nA list of payroll runs for an administration\n',
    })
    .input(
      z.object({
        payrollAdministrationId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollrunsInitiate: oc
    .route({
      method: 'POST',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/payrollruns/initiate',
      tags: ['Initiate payroll run'],
      summary: 'Initiate payroll run (verlonen)',
      description:
        "__Activity name :__ PostInitiatePayrollRunByPayrollAdministrationId This is a controller endpoint to perform an action.\n\nIn the older Loket GUI this specific action is referred to as respectively 'Verlonen' / 'Verlonen periode zonder personeel' / 'Verlonen voorgaande jaren' . If this action is performed succesfully then the payroll run will be created with status 0 and will be cued for further processing. The further processing depends on the input parameters and the payroll configuration in the given situation. After the initiated run has been picked up and processed by the background process, then the status of the run will be changed accordingly.\n\nThis action may be performed for all payroll periods that are *available for the payroll administration* AND that meet one of the following requirements;\n\nIf typeOfInitiation = 'regular' (Verlonen);\n* The very last payroll period for which an approved payroll run (status = 9) is available. Within the given year of payrolling. (This would functionally be a so-called 'correction' run)\n* The very first payroll period in time that does not yet have an approved payroll run (i.e. last payroll period with approved run + 1). Within the given year of payrolling, if available\n* The provided year may be a maximum of 7 years in the past (based on current datetime)\n\nIf typeOfInitiation = 'withoutEmploymentData' (Verlonen zonder personeel);\n* The very first payroll period in time that does not yet have an approved payroll run (i.e. last payroll period with approved run + 1). Within the active year of payrolling\n* Please note that if this type is selected then the following fields must ALL be set to null; sendEmailToEmployee, textPaySlip, textTariffPaySlip, textPayment, emailAdressPayrollRunStarted, emailFinishedPayrollRun\n\n\nIn general;\n* It is not possible to initiate a new payroll run if there is currently a payroll run with status 0  (to be processed) or 1 (awaiting approval) within the payroll administation.\n\n\n__Metadata :__  No metadata endpoint available for this controller endpoint.\n\n__Defaults :__ Defaults endpoint is available for this controller endpoint by adding /defaults. Also, an endpoint is available to retrieve initiation values for a specific period.",
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(z.object({ payrollAdministrationId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollrunsPeriodIdInitiationvalues:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/payrollruns/{periodId}/initiationvalues',
        tags: ['Initiate payroll run'],
        summary: 'Initiationvalues of a payrollrun',
        description:
          '__Activity name :__ GetPayrollrunInitiationvaluesByPayrollAdministrationIdAndPeriodId \n\nGet the initiation values for initiating a payrollrun for a specific period.\n',
      })
      .input(
        z.object({
          payrollAdministrationId: z.string(),
          periodId: z.string(),
          payrollrunId: z.uuid(),
          payrollPeriodId: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        }),
      ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrolltaxreturns: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/payrolltaxreturns',
      tags: ['Payroll tax return'],
      summary: 'List of tax returns for an administration',
      description:
        '__Activity name :__ GetPayrollTaxReturnsByPayrollAdministrationId\n\nA list of tax returns for an administration\n',
    })
    .input(
      z.object({
        payrollAdministrationId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrolltaxreturnsInitiate: oc
    .route({
      method: 'POST',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/payrolltaxreturns/initiate',
      tags: ['Initiate payroll tax return'],
      summary: 'Initiate payroll tax return (aanmaken loonaangifte)',
      description:
        "__Activity name :__ PostInitiatePayrollTaxReturnByPayrollAdministrationId\n\nThis is a controller endpoint to perform an action. \n\n\n __Metadata :__  \n There is a metadata endpoint that will return process information rather then true metadata. \n This endpoint is available by simply adding /metadata behind the URI.\n\n\n __Defaults :__ Default values for a new object can be acquired (GET) by adding `/defaults' to the POST URL. ",
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(z.object({ payrollAdministrationId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrolltaxreturnsPayrolltaxreturnIdSepafile:
    oc
      .route({
        method: 'GET',
        path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/payrolltaxreturns/{payrolltaxreturnId}/sepafile',
        tags: ['Payroll tax return downloads'],
        summary: 'Download the SEPA file for a payroll tax return',
        description:
          '__Activity name :__ GetSepaFileByPayrollAdministrationIdAndPayrollTaxReturnId\n\nGet the Sepa file for the payroll tax return\n',
      })
      .input(
        z.object({
          payrollAdministrationId: z.uuid(),
          payrolltaxreturnId: z.uuid(),
          requestedExecutionDate: z.iso.date(),
        }),
      ),
  postProvidersEmployersPayrolladministrationsPayrollAdministrationIdPeriodreadyforpayroll: oc
    .route({
      method: 'POST',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/periodreadyforpayroll',
      tags: ['Period ready for payroll'],
      summary: 'Send an email to inform the salary administrator',
      description:
        '__Activity name :__ PostPeriodReadyForPayrollByPayrollAdministrationId\n\nSend an email to inform that the period is ready for payrolling.\n',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(z.object({ payrollAdministrationId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdUpapensiondeclarations: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/upapensiondeclarations',
      tags: ['Upa pension declaration'],
      summary: 'List of UPA pension declarations',
      description:
        '__Activity name :__ GetUpaPensionDeclarationsByPayrollAdministrationId\n\nA list of UPA pension declarations for an administration\n',
    })
    .input(
      z.object({
        payrollAdministrationId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersPayrolladministrationsPayrollAdministrationIdUpapensiondeclarationsInitiate:
    oc
      .route({
        method: 'POST',
        path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/upapensiondeclarations/initiate',
        tags: ['Upa pension declaration'],
        summary: 'Initiate a UPA pension declaration',
        description:
          '__Activity name :__ PostInitiateUpaPensionDeclarationByPayrollAdministrationId\n\nInitiate the pension declaration for the next available period for the payrolladministration. Information about the next available periode can be obtained using the defaults endpoint (/defaults) \n',
        successStatus: 202,
        successDescription: 'Accepted',
      })
      .input(z.object({ payrollAdministrationId: z.uuid() })),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdYearendstatements: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/yearendstatements',
      tags: ['Year-end statement at administration level'],
      summary: 'Year-end statements for the payroll administration',
      description:
        '__Activity name :__ GetYearEndStatementsByPayrollAdministrationId\n\nGet a list of year-end statements (i.e. list of years for which year-end statements are available) for a payrolladministration.\n\nThe year-end statements at administration level are effectively a collection of year-end statements for its underlying employments. However it may also be required at the administration level in one call.\n',
    })
    .input(
      z.object({
        payrollAdministrationId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersPayrolladministrationsPayrollAdministrationIdYearendstatementsYear: oc
    .route({
      method: 'GET',
      path: '/providers/employers/payrolladministrations/{payrollAdministrationId}/yearendstatements/{year}',
      tags: ['Year-end statement at administration level'],
      summary: 'Download year-end statement of a payroll administration for a year',
      description:
        '__Activity name :__ GetYearEndStatementForYearByPayrollAdministrationId\n\nDownload the year-end statements of a payroll administration (of its underlying employment) for a year.\n\nThe year-end statements at administration level are effectively a collection of year-end statements for its underlying employments. With this endpoint it may also be required at the administration level in one call.\n\n_Please note: this endpoint may only be used to acquire a report in the pdf-type format_ \n',
    })
    .input(
      z.object({
        payrollAdministrationId: z.uuid(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2018] }),
        includeEmployeeSelfService: z.stringbool().exactOptional(),
      }),
    ),
  getProvidersEmployersUsersDownloadrequests: oc
    .route({
      method: 'GET',
      path: '/providers/employers/users/downloadrequests',
      tags: ['Download request'],
      summary: 'List of download requests for an employment',
      description:
        '__Activity name:__ GetDownloadRequestsByBearerToken\n    \n\nGet the list of download requests for an employment\n\n__Note:__ The module (product) has to be activited for all the employers the user has access to. The same holds true for the permissions (rechten) of the users for these employers.\n',
    })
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersUsersDownloadrequests: oc.route({
    method: 'POST',
    path: '/providers/employers/users/downloadrequests',
    tags: ['Download request'],
    summary: 'Create a download request',
    description:
      '__Activity name:__ PostDownloadRequestByBearerToken\n    \n\nCreate a download request for an employment\n',
    successStatus: 201,
  }),
  getProvidersEmployersUsersDownloadrequestsDownloadRequestId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/users/downloadrequests/{downloadRequestId}',
      tags: ['Download request'],
      summary: 'Details of a download request record',
      description:
        '__Activity name:__ GetDownloadRequestByDownloadRequestId\n\nGet the details of a download request record\n',
    })
    .input(z.object({ downloadRequestId: z.uuid() })),
  deleteProvidersEmployersUsersDownloadrequestsDownloadRequestId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/users/downloadrequests/{downloadRequestId}',
      tags: ['Download request'],
      summary: 'Delete a specific download request record',
      description:
        '__Activity name:__ DeleteDownloadRequestByDownloadRequestId\n\nDelete a download request for the employment\n',
    })
    .input(z.object({ downloadRequestId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersUsersDownloadrequestsDownloadRequestIdFile: oc
    .route({
      method: 'GET',
      path: '/providers/employers/users/downloadrequests/{downloadRequestId}/file',
      tags: ['Download request'],
      summary: 'Download file of download request',
      description:
        '__Activity name:__ GetFileByDownloadRequestId\n\nDownload the file of a download request record\n',
    })
    .input(z.object({ downloadRequestId: z.uuid() })),
  getProvidersEmployersUsersEmployerUserIdConfiguredexternaltenant: oc
    .route({
      method: 'GET',
      path: '/providers/employers/users/{employerUserId}/configuredexternaltenant',
      tags: ['External tenant employer user'],
      summary: 'Configured external tenant for an employer user',
      description:
        '__Activity name :__ GetConfiguredExternalTenantByEmployerUserId\n\n\n Get the external tenant that is configured for this specific user. \n',
    })
    .input(
      z.object({
        employerUserId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  patchProvidersEmployersUsersEmployerUserIdConfiguredexternaltenant: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/users/{employerUserId}/configuredexternaltenant',
      tags: ['External tenant employer user'],
      summary: 'Add an external tenant for an employer user',
      description:
        '__Activity name :__ PatchConfiguredExternalTenantByEmployerUserId\n\n__Metadata :__  N/A.\n\n__Defaults :__ N/A.\n\nModify an external tenant to the list of an configured external tenants for an employer user.\nAn configured external tenant may be removed by sending a request body with both an empty externalTenant object and an empty externalUser object.\n',
      successStatus: 201,
    })
    .input(z.object({ employerUserId: z.uuid() })),
  getProvidersEmployersUsersUserId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/users/{userId}',
      tags: ['Employer user'],
      summary: 'Details of an user',
      description: '__Activity name :__ GetEmployerUserByUserId\n\nGet the details of an user\n',
    })
    .input(z.object({ userId: z.uuid() })),
  putProvidersEmployersUsersUserId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/users/{userId}',
      tags: ['Employer user'],
      summary: 'Edit the details of an user',
      description:
        "__Activity name :__ PutEmployerUserByUserId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the details of an user\n",
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(z.object({ userId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  deleteProvidersEmployersUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/users/{userId}',
      tags: ['Employer user'],
      summary: 'Delete a specific user record',
      description: '__Activity name :__ DeleteEmployerUserByUserId\n\nDelete an existing user\n',
    })
    .input(z.object({ userId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  patchProvidersEmployersUsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/users/{userId}',
      tags: ['Employer user'],
      summary: 'Resend or change the status of an invite for an employer user.',
      description:
        "__Activity name :__ PatchEmployerUserInviteByUserId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired via /providers/employers/{employerId}/users/metadata\n\n__Defaults :__ No defaults\n\nResend or change the status of an invite for an employer user. \n",
    })
    .input(z.object({ userId: z.uuid() })),
  getProvidersEmployersUsersUserIdEmployers: oc
    .route({
      method: 'GET',
      path: '/providers/employers/users/{userId}/employers',
      tags: ['Linked employers'],
      summary: 'List of employers linked to the user',
      description:
        '__Activity name :__ GetLinkedEmployersByUserId\n\n\n List of employers accessible by the user\n',
    })
    .input(
      z.object({
        userId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersUsersUserIdIntegrations: oc
    .route({
      method: 'GET',
      path: '/providers/employers/users/{userId}/integrations',
      tags: ['User'],
      summary: 'List of all the integrations for the employer user',
      description:
        '__Activity name:__ GetEmployerUserIntegrationsByUserId\n    \n\nList of all the integrations for the employer user\n',
    })
    .input(z.object({ userId: z.uuid() })),
  putProvidersEmployersUsersUserIdIntegrationsApplicationId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/users/{userId}/integrations/{applicationId}',
      tags: ['User'],
      summary: 'Change an integration',
      description:
        '__Activity name :__ PutEmployerUserIntegrationByUserIdAndApplicationId\n\nChange the integration\n',
    })
    .input(z.object({ userId: z.uuid(), applicationId: z.uuid() })),
  deleteProvidersEmployersUsersUserIdIntegrationsApplicationId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/users/{userId}/integrations/{applicationId}',
      tags: ['User'],
      summary: 'Delete an integration',
      description:
        '__Activity name:__ DeleteEmployerUserIntegrationByUserIdAndApplicationId\n\nDelete an integration\n',
    })
    .input(z.object({ userId: z.uuid(), applicationId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersUsersUserIdIntegrationsApplicationIdLogo: oc
    .route({
      method: 'GET',
      path: '/providers/employers/users/{userId}/integrations/{applicationId}/logo',
      tags: ['User'],
      summary: 'Download the application logo',
      description:
        '__Activity name :__ GetEmployerUserIntegrationLogoByUserIdAndApplicationId\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n\nGet the logo of the application. In case no logo is know the service will return a 404.',
    })
    .input(z.object({ applicationId: z.uuid(), userId: z.string() })),
  getProvidersEmployersUsersUserIdNotificationsettings: oc
    .route({
      method: 'GET',
      path: '/providers/employers/users/{userId}/notificationsettings',
      tags: ['Employer user notification settings'],
      summary: 'The notification settings for the user',
      description:
        '__Activity name :__ GetEmployerUserNotificationSettingsByUserId \n\n\n List the configuration per notification for the user\n',
    })
    .input(
      z.object({
        userId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  patchProvidersEmployersUsersUserIdNotificationsettings: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/users/{userId}/notificationsettings',
      tags: ['Employer user notification settings'],
      summary: 'Manage the employer user notification settings',
      description:
        '__Activity name :__ PatchEmployerUserNotificationSettingsByUserId\n\nManage the employer user notifications and `notificationSet`.\n\n__Note:__ Currently the `notificationSet` doesnt do anything in regard to which notifications are enabled or disabled.  It only functions as a guide to the GUI to visualize and save the notifications linked to the `notificationSet`\n\nOnly the changes supplied are processed existing records not supplied in the request body will be left unchanged.  e.g. If three notifications are enabled for the user and a patch is performed with in the body one new notification with the `isEnabled` = true. The result will be that the user has 4 enabled notifications.\n',
    })
    .input(z.object({ userId: z.uuid() })),
  getProvidersEmployersWorkflowsWorkflowId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/workflows/{workflowId}',
      tags: ['Workflows'],
      summary: 'Details of a workflow',
      description: '__Activity name:__ GetWorkflowByWorkflowId\n\nGet the details of a workflow \n',
    })
    .input(z.object({ workflowId: z.uuid() })),
  putProvidersEmployersWorkflowsWorkflowId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/workflows/{workflowId}',
      tags: ['Workflows'],
      summary: 'Change the workflow',
      description:
        "__Activity name:__ PutWorkflowByWorkflowId\n  \n\nAllows the user to change certain asspects of the workflow\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n",
    })
    .input(z.object({ workflowId: z.uuid() })),
  postProvidersEmployersWorkflowsWorkflowIdTransition: oc
    .route({
      method: 'POST',
      path: '/providers/employers/workflows/{workflowId}/transition',
      tags: ['Workflows'],
      summary: 'Allows the user to transition the workflow.',
      description:
        '__Activity name:__ TransitionWorkflowByWorkflowId\n  \n\nAllows the user to transition the workflow to a different state. \nUse the workflows endpoint and then the `allowedTransitions` element to determine what to submit to this endpoint.',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(z.object({ workflowId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersWorkflowtriggermappingsWorkflowTriggerMappingId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/workflowtriggermappings/{workflowTriggerMappingId}',
      tags: ['Workflow trigger mapping'],
      summary: 'Details of a workflow trigger mapping record',
      description:
        '__Activity name:__ GetWorkflowTriggerMappingByWorkflowTriggerMappingId\n\nGet the details of a workflow trigger mapping\n',
    })
    .input(z.object({ workflowTriggerMappingId: z.uuid() })),
  putProvidersEmployersWorkflowtriggermappingsWorkflowTriggerMappingId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/workflowtriggermappings/{workflowTriggerMappingId}',
      tags: ['Workflow trigger mapping'],
      summary: 'Edit the details of a workflow trigger mapping record',
      description:
        "__Activity name:__ PutWorkflowTriggerMappingByWorkflowTriggerMappingId\n\nEdit the details for a workflow trigger mapping record\n\nPossible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
    })
    .input(z.object({ workflowTriggerMappingId: z.uuid() })),
  deleteProvidersEmployersWorkflowtriggermappingsWorkflowTriggerMappingId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/workflowtriggermappings/{workflowTriggerMappingId}',
      tags: ['Workflow trigger mapping'],
      summary: 'Delete a specific workflow trigger mapping record',
      description:
        '__Activity name:__ DeleteWorkflowTriggerMappingByWorkflowTriggerMappingId\n\nDelete a workflow trigger mapping record for the employer\n',
    })
    .input(z.object({ workflowTriggerMappingId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployerId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}',
      tags: ['Employer'],
      summary: 'Details of an employer',
      description:
        '__Activity name :__ GetEmployerByEmployerId\n\nGet the details of a single employers\n',
    })
    .input(z.object({ employerId: z.uuid() })),
  putProvidersEmployersEmployerId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/{employerId}',
      tags: ['Employer'],
      summary: 'Edit the details of an employer',
      description:
        "__Activity name:__ PutEmployerByEmployerId\n\nEdit the details of an employer\n\nPossible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdActualorganizationalentities: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/actualorganizationalentities',
      tags: ['Actuals'],
      summary: 'List of actual organizational entities for an employer',
      description:
        '__Activity name:__ GetActualOrganizationalEntitiesByEmployerId\n    \n\nGet the list of actual organizational entities for an employer\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdActualwages: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/actualwages',
      tags: ['Actuals'],
      summary: 'List of actual wages for an employer',
      description:
        '__Activity name:__ GetActualWagesByEmployerId\n    \n\nGet the list of actual wages for an employer\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdActualworkinghours: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/actualworkinghours',
      tags: ['Actuals'],
      summary: 'List of actual working hours for an employer',
      description:
        '__Activity name:__ GetActualWorkingHoursByEmployerId\n    \n\nGet the list of actual working hours for an employer\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdAdministrations: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/administrations',
      tags: ['Administration'],
      summary: 'List of administrations for an employer',
      description:
        '__Activity name :__ GetAdministrationsByEmployerId\n\nGet a list of all administrations (both payroll and non-payroll) for an employer. This endpoint only returns properties that are shared between payroll and non-payroll administrations. For more detailed properties, use the respective endpoints for payroll and non-payroll administrations.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdAnnouncements: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/announcements',
      tags: ['Announcement'],
      summary: 'Get a list of announcements for an employer.',
      description:
        '__Activity name :__ GetAnnouncementsByEmployerId\n\nGet a list of announcements for an employer. The list contains a isRead parameter.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdApplications: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/applications',
      tags: ['Application'],
      summary: 'List of all the applications available to the employer',
      description:
        '__Activity name:__ GetAvailableApplicationsByEmployerId\n    \n\nList of all the applications available to the employer.\n',
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdApplicationsApplicationIdUsers: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/applications/{applicationId}/users',
      tags: ['Application'],
      summary: 'List of all the users linking the applications and the employer',
      description:
        '__Activity name:__ GetLinkedUsersByEmployerIdAndApplicationId\n    \n\nList of all users that are configred to have both access to the employer and have an connection with the application.\n',
    })
    .input(z.object({ employerId: z.uuid(), applicationId: z.uuid() })),
  getProvidersEmployersEmployerIdAssessments: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/assessments',
      tags: ['Assessment'],
      summary: 'List of assessments',
      description:
        '__Activity name :__ GetAssessmentsByEmployerId\n\n\nRetrieve a list of assessments.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdAssignedworkflows: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/assignedworkflows',
      tags: ['Workflows'],
      summary: 'Workflows assigned to the user',
      description:
        '__Activity name:__ GetAssignedWorkflowsByEmployerId\n    \n\nGet the list workflows that are assigned to the user or the role of the user.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdAuditTrailEmployeeData: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/auditTrail/EmployeeData',
      tags: ['Audit trail'],
      summary: 'Get the employee data audit trail',
      description:
        '__Activity name :__ GetEmployeeDataAuditTrailByEmployerId\n\nGet the mutations for the all the tables linked to the employee (this includes employment and underlying entities).\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
        startDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-01'] }),
        endDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2020-08-31'] }),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdAuthorizations: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/authorizations',
      tags: ['Authorizations'],
      summary: 'List of authorized activities with regard to the employer',
      description:
        '__Activity name :__ GetAuthorizationsByEmployerId\n\nGet the array of activities the user is authenticated for with regard to the specified employer\n',
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdBenefitinkindtypes: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/benefitinkindtypes',
      tags: ['Benefit in kind type'],
      summary: 'List benefit in kind types for an employer',
      description:
        '__Activity name :__ GetBenefitInKindTypesByEmployerId\n\nGet a list of the benefit in kind types for an employer.\n\n__Note:__ The benefit in kind types defined at the employer level can be used as value for the field typeOfBenefitInKind in the BenefitInKind resource at the employment level.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdBenefitinkindtypes: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/benefitinkindtypes',
      tags: ['Benefit in kind type'],
      summary: 'Add an benefit in kind type for an employer',
      description: '__Activity name :__ PostBenefitInKindTypeByEmployerId\n',
      successStatus: 201,
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdBillableitems: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/billableitems',
      tags: ['Billable item'],
      summary: 'List of billable items',
      description:
        '__Activity name :__ GetBillableItemsByEmployerId\n\nGet a list of all billable items for the employer. \n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdConceptemployees: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/conceptemployees',
      tags: ['Concept employee'],
      summary: 'List of concept employee for an employer',
      description:
        '__Activity name :__ GetConceptEmployeesByEmployerId\n\nGet a list of all concept employee for the given employer. Concept employee can be used as a template/prefill when creating a new employee/employment.  <br/> This function may also be used in case one does not have all the required fields to create a new employee/employment. The validations are disabled for a concept employee allowing one to create a concept employee filling only a subset of available fields, then later "promoting" the Concept employee in loket.nl to employee/employment. \n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdConceptemployees: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/conceptemployees',
      tags: ['Concept employee'],
      summary: 'Create a concept employee for an employer',
      description:
        '__Activity name :__ PostConceptEmployeeByEmployerId\n\nCreate a concept employee for an employer\n\n* Possible options (metadata) for generic fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the URL.\n* Possible options dependent on a specific payrollAdministration can be acquired via `../providers/employers/conceptemployees/metadata/payrolladministration/{payrollAdministrationId}`.\n* Possible options for payGrade can be acquired via `../providers/employers/conceptemployees/metadata/payrolladministration/{payrollAdministrationId}/payscale/{payScaleKey}`.\nA `payGrade` has time based values dictating the wage for a given period. These values can be acquired by performing another metadata request to GET `../providers/employers/conceptemployees/metadata/payrolladministration/{payrollAdministrationId}/payscale/{payScaleKey}/paygrade/{payGradeKey}`. This endpoint has the optional parameter "date" that may be used to specifying a measure date.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults` to the POST URL. \n\n        \nDefault values that are dependent on the selected payroll administration can be acquired by adding `/providers/employers/conceptemployees/defaults/payrolladministration/{payrollAdministrationId}` to the POST URL.\n\n__NonPayrollAdministrations__ For nonPayrollAdministrations the equivalent MetaData-endpoints are also available as described above. However NO specific defaults endpoint is available for the nonPayrollAdministration.\n',
      successStatus: 201,
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdConceptemployeesSelfservice: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/conceptemployees/selfservice',
      tags: ['Concept employee self service'],
      summary: "List of Concept employee's and their ESS (WNL) status",
      description:
        "__Activity name :__ GetConceptEmployeeSelfServiceByEmployerId\n\nGet a list of all the Concept employee's and their status regarding to ESS (werknemer.loket).\n",
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdContractcodes: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/contractcodes',
      tags: ['Contract code'],
      summary: 'List contract codes for an employer',
      description:
        '__Activity name :__ GetContractCodesByEmployerId\n\n\nGet a list of the contract codes for an employer.\n\n__Note:__ The contract codes defined at the employer level can be used as value for the field contractCode in the WorkingHours and ConceptEmployee resource.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdContractcodes: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/contractcodes',
      tags: ['Contract code'],
      summary: 'Add a contract code for an employer',
      description: '__Activity name :__ PostContractCodeByEmployerId\n',
      successStatus: 201,
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdCustomfields: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/customfields',
      tags: ['Custom field'],
      summary: 'List custom fields for an employer',
      description:
        '__Activity name :__ GetCustomFieldsByEmployerId\n\nGet a list of the custom fields for an employer.\n\n__Note:__ The custom fields defined at the employer level can be used at the employee and employment level.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdCustomfields: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/customfields',
      tags: ['Custom field'],
      summary: 'Add a custom field for an employer',
      description: '__Activity name :__ PostCustomFieldByEmployerId\n',
      successStatus: 201,
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdCustomholidays: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/customholidays',
      tags: ['Custom holiday'],
      summary: 'List custom holidays for an employer',
      description:
        '__Activity name :__ GetCustomHolidaysByEmployerId\n\nGet a list of the custom holidays for an employer.\n\n__Note:__ The custom holidays defined at the employer level can be used at the employee and employment level.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdCustomholidays: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/customholidays',
      tags: ['Custom holiday'],
      summary: 'Add a custom holiday for an employer',
      description: '__Activity name :__ PostCustomHolidayByEmployerId\n',
      successStatus: 201,
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdDashboard: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/dashboard',
      tags: ['Employer dashboard'],
      summary: 'Dashboard of an employer',
      description:
        '__Activity name :__ GetEmployerDashboardByEmployerId\n\nGet the url for the Qlik dashboard for this employer.\nPlease note: the Qlik dashboard is only accessible for users with an assigned Qlik dashboard licenses.\n',
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdDashboardLicenses: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/dashboardLicenses',
      tags: ['Dashboard licenses'],
      summary: 'Get the list dashboard licenses',
      description:
        '__Activity name :__ GetDashboardLicensesByEmployerId\n\n\n Get the list dashboard licenses\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployerIdDashboardLicenses: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/{employerId}/dashboardLicenses',
      tags: ['Dashboard licenses'],
      summary: 'Edit the dashboard license',
      description:
        '__Activity name:__ PutDashboardLicensesByEmployerId\n\nEdit the dashboard licenses\n\n__Metadata :__ There is no metadata endpoint for this resource.\n',
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdDatanewbusinesstoken: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/datanewbusinesstoken',
      tags: ['Data New Business'],
      summary: 'Get Data New Business token for an employer',
      description:
        '__Activity name :__ GetDataNewBusinessTokenByEmployerId\n\nGet a token for calling the Data New Business (DNB) API.  DNB is a part of Van Spaendonck and with its API, DNB provides users data-based insights such as the salary checker. \n',
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdDepartments: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/departments',
      tags: ['Departments'],
      summary: 'List of departments',
      description:
        '__Activity name :__ GetDepartmentsByEmployerId\n\nGet a list of all departments for the employer. This is the point where the departments available for use at employment level (organizational entity) are managed.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdDepartments: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/departments',
      tags: ['Departments'],
      summary: 'Create a department for an employer',
      description:
        "__Activity name:__ PostDepartmentByEmployerId\n    \n\nCreate a department for an employer\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults:__ No default values\n",
      successStatus: 201,
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdDocuments: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/documents',
      tags: ['Employer dossier'],
      summary: 'Get a list of employer dossier documents',
      description:
        '__Activity name :__ GetDocumentsByEmployerId\n\nGet a list of documents within the employer dossier (werkgeverdossier). Via Qwoater.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdDocuments: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/documents',
      tags: ['Employer dossier'],
      summary: 'Upload a document to the employer dossier',
      description:
        "__Activity name :__ PostDocumentByEmployerId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\nUpload a document within the employer dossier (werkgeverdossier). Via Qwoater.\n",
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdDocumentsAuthorizations: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/documents/authorizations',
      tags: ['Document Management'],
      summary: 'List of authorizations',
      description:
        '__Activity name :__ GetDossierAuthorizationsByEmployerId\n\nGet the authorizations per role and per category. Via Qwoater.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployerIdDocumentsAuthorizations: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/{employerId}/documents/authorizations',
      tags: ['Document Management'],
      summary: 'Edit the authorization matrix',
      description:
        '__Activity name:__ PutDossierAuthorizationsByEmployerId\n\nEdit the authorizations. Categories not included in de request will be set to inaccessible for all roles.\n',
    })
    .input(z.object({ employerId: z.uuid() })),
  deleteProvidersEmployersEmployerIdDocumentsCompletedossier: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/{employerId}/documents/completedossier',
      tags: ['Document Management'],
      summary: 'Delete complete dossier',
      description:
        '__Activity name:__ DeleteCompleteDossierByEmployerId\n\nDelete all documents in the dossier of an employer and the underlying employments\n',
    })
    .input(z.object({ employerId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  postProvidersEmployersEmployerIdDocumentsCompletedossierInitiate: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/documents/completedossier/initiate',
      tags: ['Document Management'],
      summary: 'Generate complete dossier',
      description:
        '__Activity name:__ PostInitiateCompleteDossierByEmployerId\n\nInitiate the proces to generate a zip file containing the complete dossier. (via Qwoater)\n',
      successStatus: 202,
      successDescription: 'Initiated',
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdDocumentsDocumentId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/documents/{documentId}',
      tags: ['Employer dossier'],
      summary: 'Download employer dossier document',
      description:
        '__Activity name :__ GetDocumentByEmployerIdAndDocumentId\n\nDownload the file of a given employer dossier entry. Via Qwoater.\n',
      successDescription:
        'OK. Output type may be of any extension type that is supported by Qwoater.',
    })
    .input(z.object({ employerId: z.uuid(), documentId: z.string() })),
  putProvidersEmployersEmployerIdDocumentsDocumentId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/{employerId}/documents/{documentId}',
      tags: ['Employer dossier'],
      summary: 'Edit the details of an employer dossier document',
      description:
        '__Activity name:__ PutDocumentByEmployerIdAndDocumentId\n\nEdit the details for a document in the employer dossier\n',
    })
    .input(z.object({ employerId: z.uuid(), documentId: z.string() })),
  deleteProvidersEmployersEmployerIdDocumentsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/{employerId}/documents/{documentId}',
      tags: ['Employer dossier'],
      summary: 'Delete a document in the employer dossier',
      description:
        '__Activity name:__ DeleteDocumentByEmployerIdAndDocumentId\n\nDelete a document in the employer dossier\n',
    })
    .input(z.object({ employerId: z.uuid(), documentId: z.string() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployerIdDocumentsDocumentIdAudittrail: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/documents/{documentId}/audittrail',
      tags: ['Employer dossier'],
      summary: 'Get audittrail for the document in the employer dossier',
      description:
        '__Activity name :__ GetAuditTrailByEmployerIdAndDocumentId\n\nGet audittrail for the document in the employer dossier.\n',
    })
    .input(
      z.object({
        documentId: z.string(),
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdDocumenttemplates: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/documenttemplates',
      tags: ['Document template'],
      summary: 'Get a list of document templates',
      description:
        "__Activity name :__ GetDocumentTemplatesByEmployerId\n\nGet a list of document templates within the employer dossier (werkgeverdossier). Via Qwoater. Note that the 'category' field contains the category of the template.\n",
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdDocumenttemplates: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/documenttemplates',
      tags: ['Document template'],
      summary: 'Upload a document template to the employer dossier',
      description:
        "__Activity name :__ PostDocumentTemplateByEmployerId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\nUpload a document template within the employer dossier (werkgeverdossier). Via Qwoater.\n",
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdDocumenttemplatesDocumentId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/documenttemplates/{documentId}',
      tags: ['Document template'],
      summary: 'Download template document',
      description:
        '__Activity name :__ GetDocumentTemplateByEmployerIdAndDocumentId\n\nDownload the document template of a given template entry. Via Qwoater.\n',
      successDescription: 'OK.',
    })
    .input(z.object({ employerId: z.uuid(), documentId: z.string() })),
  putProvidersEmployersEmployerIdDocumenttemplatesDocumentId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/{employerId}/documenttemplates/{documentId}',
      tags: ['Document template'],
      summary: 'Edit the details of an document template',
      description:
        '__Activity name:__ PutDocumentTemplateByEmployerIdAndDocumentId\n\nEdit the details for a document template in the employer dossier\n',
    })
    .input(z.object({ employerId: z.uuid(), documentId: z.string() })),
  deleteProvidersEmployersEmployerIdDocumenttemplatesDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/{employerId}/documenttemplates/{documentId}',
      tags: ['Document template'],
      summary: 'Delete a document template in the employer dossier',
      description:
        '__Activity name:__ DeleteDocumentTemplateByEmployerIdAndDocumentId\n\nDelete a document template in the employer dossier\n',
    })
    .input(z.object({ employerId: z.uuid(), documentId: z.string() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  postProvidersEmployersEmployerIdDocumenttemplatesDocumentIdGeneratedocuments: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/documenttemplates/{documentId}/generatedocuments',
      tags: ['Generate document'],
      summary: 'Generate documents for selected employments',
      description:
        '__Activity name :__ PostGenerateDocumentsByEmployerIdAndDocumentId\n\n__Metadata:__ Available templates can be acquired(GET) at Employer level(/v2/providers/employers/{employerId}/documenttemplates/generatedocument/metadata).\n\nGenerate documents for a selection of employments and store it in the employment dossier. Via Qwoater. (One document is generated and stored for each selected employment)\n',
      successStatus: 202,
      successDescription: 'OK. The process of generating documents has started.',
    })
    .input(z.object({ employerId: z.uuid(), documentId: z.string() })),
  getProvidersEmployersEmployerIdEducationfurtherindications: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/educationfurtherindications',
      tags: ['Education further indication'],
      summary: 'List education further indications for an employer',
      description:
        '__Activity name :__ GetEducationFurtherIndicationsByEmployerId\n\nGet a list of the education further indications for an employer.\n\n__Note:__ The education further indications defined at the employer level can be used as value for the field furtherIndication in the Education resource at the employee level.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdEducationfurtherindications: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/educationfurtherindications',
      tags: ['Education further indication'],
      summary: 'Add an education further indication for an employer',
      description: '__Activity name :__ PostEducationFurtherIndicationByEmployerId\n',
      successStatus: 201,
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdEducationtypes: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/educationtypes',
      tags: ['Education type'],
      summary: 'List education types for an employer',
      description:
        '__Activity name :__ GetEducationTypesByEmployerId\n\nGet a list of the education types for an employer.\n\n__Note:__ The education types defined at the employer level can be used as value for the field typeOfEducation in the Education resource at the employee level.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdEducationtypes: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/educationtypes',
      tags: ['Education type'],
      summary: 'Add an education type for an employer',
      description: '__Activity name :__ PostEducationTypeByEmployerId\n',
      successStatus: 201,
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdEmailidentities: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/emailidentities',
      tags: ['Email Identities'],
      summary: 'List of EmailIdentities for an employer',
      description:
        '__Activity name:__ GetEmailIdentitiesByEmployerId\n    \n\nGet the list of EmailIdentities for an employer. \n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdEmailidentities: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/emailidentities',
      tags: ['Email Identities'],
      summary: 'Create an EmailIdentity for an employer',
      description:
        '__Activity name:__ PostEmailIdentityByEmployerId\n    \n\nCreate an EmailIdentity for an employer.\n',
      successStatus: 201,
    })
    .input(z.object({ employerId: z.uuid() })),
  postProvidersEmployersEmployerIdEmailidentitiesVerify: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/emailidentities/verify',
      tags: ['Email Identities'],
      summary: 'Verify an EmailIdentity for an employer',
      description:
        '__Activity name:__ PostVerifyEmailIdentityByEmployerId\n    \n\nVerify an EmailIdentity for an employer. The verficationstatus will we saved and used by Loket when sending email. \n',
      successStatus: 201,
      successDescription: 'Verified',
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdEmailtemplates: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/emailtemplates',
      tags: ['Email templates'],
      summary: 'List email templates for an employer',
      description:
        '__Activity name :__ GetEmailTemplatesByEmployerId\n\nGet a list of the email templates for an employer.\n\n__Note:__ Email templates can be defined on employer, provider and loket level. This endpoint returns for each emailtype the email template which is currently in use for the employer.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdEmailtemplatesEmailTemplateId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/emailtemplates/{emailTemplateId}',
      tags: ['Email templates'],
      summary: 'Details of an email template',
      description:
        '__Activity name :__ GetEmailTemplateByEmployerIdAndEmailTemplateId\n\nGet the details of an email template. The available email template placeholders can be aquired by adding /metadata to the url.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
        emailTemplateId: z.string(),
        emailtemplateId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  putProvidersEmployersEmployerIdEmailtemplatesEmailTemplateId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/{employerId}/emailtemplates/{emailTemplateId}',
      tags: ['Email templates'],
      summary: 'Edit an email template record',
      description:
        '__Activity name :__ PutEmailTemplateByEmployerIdAndEmailTemplateId\n\nEdit the email template. The subject, body and senderEmail can be editted. \n',
    })
    .input(
      z.object({ employerId: z.string(), emailTemplateId: z.string(), emailtemplateId: z.uuid() }),
    ),
  deleteProvidersEmployersEmployerIdEmailtemplatesEmailTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/{employerId}/emailtemplates/{emailTemplateId}',
      tags: ['Email templates'],
      summary: 'Delete an email template record',
      description:
        '__Activity name :__ DeleteEmailTemplateByEmployerIdAndEmailTemplateId\n\nDelete an existing email template record\n',
    })
    .input(
      z.object({ employerId: z.string(), emailTemplateId: z.string(), emailtemplateId: z.uuid() }),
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployerIdEmployees: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees',
      tags: ['Employee'],
      summary: 'List of employees for an employer',
      description:
        '__Activity name :__ GetEmployeesByEmployerId\n\nGet a list of all employees for the given employer\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdEmployeesActualpartners: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/actualpartners',
      tags: ['Actuals'],
      summary: 'List of Partners for an employer',
      description:
        '__Activity name:__ GetActualPartnersByEmployerId\n    \n\nGet the list of Actual partners for all employees of an employer\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdEmployeesChildren: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/children',
      tags: ['Actuals'],
      summary: 'List of Children for an employer',
      description:
        '__Activity name:__ GetChildrenByEmployerId\n    \n\nGet the list of Children for all employees of an employer\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdEmployeesContacts: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/contacts',
      tags: ['Actuals'],
      summary: 'List of Contacts for an employer',
      description:
        '__Activity name:__ GetContactsByEmployerId\n    \n\nGet the list of Contacts for all employees of an employer\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdEmployeesEmployments: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/employments',
      tags: ['Employment'],
      summary: 'List of employments for an employer',
      description:
        '__Activity name :__ GetEmploymentsByEmployerId\n\nGet a list of employments for an employer\n\nThis endpoint only returns the employments that meet the filter settings set at the user level. Note that filter settings are set for a user <-> employer <-> client combination.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdEmployeesEmploymentsWageProposals: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/employments/WageProposals',
      tags: ['Wage proposal'],
      summary: 'List of wage proposals for the employments of an employer',
      description:
        '__Activity name :__ GetWageProposalsByEmployerId\n\nReturns a list of wage proposals for the employments of the employer.\nA wage proposal is created when an employment reaches the criteria set for the next tier of wage. \nE.G the minimum wage is linked to the age of a person so a wage proposal is created 60 days befor the birthday of an employment linked to the minimum wage and configured for wage proposals.\nVia this functionality the created wage proposal can be approved or rejected resulting in either a new wage record updated to reflect the correct wage or in case of a rejection the employment is disabled for wage proposals.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdEmployeesEmploymentsActualbenefitsanddeductions: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/employments/actualbenefitsanddeductions',
      tags: ['Actuals'],
      summary: 'List of actual benefitsanddeductions for an employer',
      description:
        '__Activity name:__ GetActualBenefitsAndDeductionsByEmployerId\n    \n\nGet the list of actual benefitsanddeductions for an employer\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdEmployeesEmploymentsBenefitsanddeductions: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/employees/employments/benefitsanddeductions',
      tags: ['Collective benefits and deductions'],
      summary: 'Create benefits and deductions for multiple employments',
      description:
        '__Activity name :__ PostCollectiveBenefitsAndDeductionsByEmployerId\n\nCreate new benefits and deduction records for multiple employments of an employer\n',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdEmployeesEmploymentsCalendarAbsences: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/employments/calendar/absences',
      tags: ['Calendar'],
      summary: 'List absences per employment (for calendar)',
      description:
        '__Activity name :__ GetCalendarAbsencesByEmployerId\n\nFor a calendar, this endpoint return the absence calendar items PER specific employment.\n\nThis endpoint only returns objects for which the employment meets the filter settings set at the user level. Note that filter settings are set for a user <-> employer <-> client combination.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
        startDate: z.iso.date(),
        endDate: z.iso.date(),
      }),
    ),
  getProvidersEmployersEmployerIdEmployeesEmploymentsCalendarAvailablehours: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/employments/calendar/availablehours',
      tags: ['Calendar'],
      summary: 'List available hours per employment (for calendar)',
      description:
        '__Activity name :__ GetCalendarAvailableHoursByEmployerId\n\nFor a calendar, this endpoint returns the availability of an employment expressed as a pattern for both odd and even weeks. Note that multiple patterns can be active in the time period that is requested using the query parameter `startDate` and `endDate`. While multiple patterns can be returned, on any date only one pattern is active. The patterns do not overlap.\n\nThe available hours for a day are determined by the bi-weekly work pattern (as defined in the Working Hours resource) if such a work pattern is present for the employment. If no bi-weekly work pattern is present and the employment is NOT an on-call employment than the number of standard hours (either shiftHours or deviatingHoursPerWeek) is equally divided over the working days within each week (Monday through Friday).\n\nThis endpoint only returns objects for which the employment meets the filter settings set at the user level. Note that filter settings are set for a user <-> employer <-> client combination.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
        startDate: z.iso.date(),
        endDate: z.iso.date(),
      }),
    ),
  getProvidersEmployersEmployerIdEmployeesEmploymentsCalendarLeave: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/employments/calendar/leave',
      tags: ['Calendar'],
      summary: 'List leave per employment (for calendar)',
      description:
        "__Activity name :__ GetCalendarLeaveByEmployerId\n\nThis endpoint return the leave calendar items for each employment. Please note: this endpoint only will return calendar items based on leave of the type 'opname'.\n\nThis endpoint only returns objects for which the employment meets the filter settings set at the user level. Note that filter settings are set for a user <-> employer <-> client combination.\n",
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
        startDate: z.iso.date(),
        endDate: z.iso.date(),
      }),
    ),
  getProvidersEmployersEmployerIdEmployeesEmploymentsCalendarLeaverequests: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/employments/calendar/leaverequests',
      tags: ['Calendar'],
      summary: 'List leave requests per employment (for calendar)',
      description:
        "__Activity name :__ GetCalendarLeaveRequestsByEmployerId\n\nFor a calendar, this endpoint return the leave requests calendar items PER specific employment.\n\nPlease note: this endpoint only will return calendar items based on leave request with status 'ingediend'.\n\nThis endpoint only returns objects for which the employment meets the filter settings set at the user level. Note that filter settings are set for a user <-> employer <-> client combination.\n",
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
        startDate: z.iso.date(),
        endDate: z.iso.date(),
      }),
    ),
  getProvidersEmployersEmployerIdEmployeesEmploymentsComprehensive: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/employments/comprehensive',
      tags: ['Employment'],
      summary: 'List of employments with additional entities',
      description:
        '__Activity name :__ GetEmploymentsComprehensiveByEmployerId\n\nGet a list of employments for an employer.  With this version we introduced the "Comprehensive" resource which contains additional entities. \n\nThis endpoint only returns the employments that meet the filter settings set at the user level. Note that filter settings are set for a user <-> employer <-> client combination.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdEmployeesEmploymentsDeclarations: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/employments/declarations',
      tags: ['Declarations'],
      summary: 'List of declarations for the employees of an employer',
      description:
        '__Activity name :__ GetDeclarationsByEmployerId\n\nReturns a list of declarations for the employments of the employer\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdEmployeesEmploymentsDeclarationsWithattachment: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/employments/declarations/withattachment',
      tags: ['Declarations attachments'],
      summary: 'Get a list of declarations with attachment',
      description:
        "__Activity name :__ GetDeclarationsWithAttachmentByEmployerId\n\nGet a list of all declarationId's of declarations that have an attachment to it. \n\nThe attachment is stored in Qwoater, and thus on the background a call to Qwoater will be performed to check whether an attachment is available for a declaration.\n\nIf an attachment is available then a call may be performed to the other endpoint to actually start downloading the attachment for this declaration.\n",
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdEmployeesEmploymentsLastmodifiedversionnumbers: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/employments/lastmodifiedversionnumbers',
      tags: ['Last modified version numbers'],
      summary: 'List of employment version numbers',
      description:
        "__Activity name :__ GetEmploymentLastModifiedVersionNumbersByEmployerId\n\nThis endpoint is similar to the GetEmployerLastModifiedVersionNumbersByUser endpoint described above. Please check out that description for required context.\n\nIn addition to the version on employer level, this endpoint allows you to check if this employment has any changes since your last synchronization. Consequently, this endpoint may be used to further decrease the amount of required calls when performing a synchronization.\n\nAs can be seen in the set of 'underlying' tables, also changes in Employee information corresponding to the Employment is reflected in the version number.\n\n**How to use**\n\n*Recommended usage*\n* Perform all recommended steps in the description of the employer version number endpoint\n* Use the exact SAME filter parameter to this endpoint. The resulting list will contain only the employment for which changes have occured since your last synchronization.\n",
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdEmployeesEmploymentsLeaverequests: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/employments/leaverequests',
      tags: ['Leave request'],
      summary: 'List of leave requests for the employees of an employer',
      description:
        '__Activity name :__ GetLeaveRequestsByEmployerId\n\nReturns a list of leave requests for the employments of the employer\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdEmployeesEmploymentsMinimized: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/employments/minimized',
      tags: ['Employment'],
      summary: 'List of employments with fewer fields for performance reasons',
      description:
        '__Activity name :__ GetEmploymentsMinimizedByEmployerId\n\nGet a list of employments for an employer.  With this version we introduced the "Minimized" resource which contains fewer fields.  This version should increase performance when requesting employments for large employer.\n\nThis endpoint only returns the employments that meet the filter settings set at the user level. Note that filter settings are set for a user <-> employer <-> client combination.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdEmployeesEmploymentsWages: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/employees/employments/wages',
      tags: ['Collective wage'],
      summary: 'Create wages for multiple employments',
      description:
        '__Activity name :__ PostCollectiveWageByEmployerId\n\nCreate new grosswage records for multiple employments of an employer\n',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdEmployeesSelfservice: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employees/selfservice',
      tags: ['Employee self service'],
      summary: "List of employee's and their ESS (WNL) status",
      description:
        "__Activity name :__ GetEmployeeSelfServiceByEmployerId\n\nGet a list of all the employee's and their status regarding to ESS (werknemer.loket).\n",
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  patchProvidersEmployersEmployerIdEmployeesSelfservice: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/{employerId}/employees/selfservice',
      tags: ['Employee self service'],
      summary: 'Change the ESS access for several employees',
      description:
        '__Activity name :__ PatchEmployeeSelfServiceAccessByEmployerId\n\nThis endpoint allows the user to change the status of access to ESS for several employees of the employer.\n',
    })
    .input(z.object({ employerId: z.string() })),
  getProvidersEmployersEmployerIdEmploymenttemplates: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/employmenttemplates',
      tags: ['Employment template'],
      summary: 'Employment templates',
      description:
        "__Activity name :__ GetEmploymentTemplatesByEmployerId\nGet the employment templates that are available at this employer's level. \n\nAn employment templates (werknemersjabloon) provides as predefined set of values for a new employment.  This is mostly when creating a new employee or employment as this allows the user to apply the template's values and augment this with any specific values.\n",
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdExternaltenants: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/externaltenants',
      tags: ['External tenant'],
      summary: 'Get available external tenants (employer scope)',
      description:
        '__Activity name:__ GetExternalTenantsByEmployerId\n    \n\nGet a list of external tenants that are available within the scope of this employer.\nAn external tenant may be registered for a Loket user, and may be used to login to Loket using Azure Active Directory. \n',
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdFunctions: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/functions',
      tags: ['Functions'],
      summary: 'List of functions',
      description:
        '__Activity name :__ GetFunctionsByEmployerId\n\nGet a list of all functions for the employer. This is the point where the functions available for use at employment level (organizational entity) are managed.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdFunctions: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/functions',
      tags: ['Functions'],
      summary: 'Create a function for an employer',
      description:
        '__Activity name:__ PostFunctionByEmployerId\n    \n\nCreate a function for an employer\n\n__Metadata:__ No metadata\n\n__Defaults:__ No default values\n',
      successStatus: 201,
    })
    .input(z.object({ employerId: z.uuid() })),
  postProvidersEmployersEmployerIdLeave: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/leave',
      tags: ['Collective leave'],
      summary: 'Post leave for multiple employments.',
      description:
        '__Activity name:__ PostCollectiveLeaveByEmployerId\n\nPost leave for a set of employments under an employer.\n\n__Metadata :__ There is no metadata endpoint for this resource.\n\n__Defaults :__ Defaults are available at /defaults.\n',
      successStatus: 202,
      successDescription: 'OK. the specified leave is applied to the selected employments.',
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdLeaveProposedleavehours: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/leave/proposedleavehours',
      tags: ['Leave'],
      summary: 'Get the proposed number of leave hours for all employments of an employer',
      description:
        '__Activity name :__ GetProposedLeaveHoursByEmployerId\n\nReturns the numberOfHours (only in hours) calculated based on the employments working- hours/schedual \n\n__Note:__  The function will only work if the employment is either linked to no leave policy or linked to only leave policy(s) that use hours as the unit of leave.\n\nFurther more how the leave hours are calculated can be managed in the leave policy with the `applyLeaveSchedule` and `working hours` resource with the field `calculateUsingWorkPattern.leaveHours` The order is as follows. If calculateUsingWorkPattern.leaveHours is true the work patern from workinghours is used otherwise if applyLeaveSchedule is set to true the `leavePattern` is used otherwise the workinghours are used\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
        startDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2022-08-01'] })
          .exactOptional(),
        endDate: z
          .string()
          .regex(/date/)
          .meta({ examples: ['2022-08-07'] })
          .exactOptional(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdLeavePolicies: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/leavePolicies',
      tags: ['Leave policy'],
      summary: 'List of all the leave policies',
      description:
        '__Activity name :__ GetLeavePoliciesByEmployerId <br/>  <br/>  Returns all the leave policies for the given employer.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdLeavePolicies: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/leavePolicies',
      tags: ['Leave policy'],
      summary: 'Create a leave policy',
      description: '__Activity name :__ PostLeavePolicyByEmployerId\n\nAdd a leave policy\n',
      successStatus: 201,
    })
    .input(z.object({ employerId: z.uuid() })),
  patchProvidersEmployersEmployerIdLeavePolicies: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/{employerId}/leavePolicies',
      tags: ['Leave policy'],
      summary: 'Create a leave policy based on an existing leave policy',
      description:
        '__Activity name :__ PatchCopyLeavePolicyByEmployerId\n\nAdd a leave policy based on an existing leave policy at providerlevel. (Create a copy)\n',
      successStatus: 201,
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdLeavebalances: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/leavebalances',
      tags: ['Leave balance'],
      summary: 'The leave balance for all employments',
      description:
        '__Activity name :__ GetLeaveBalancesByEmployerId <br/>  <br/>  Returns the yearly leave balances for all employments\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2020-12-31'] })
          .exactOptional(),
        leaveType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ examples: [[1, 15, 99]] }),
            ),
          )
          .exactOptional(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdLeavebalancesGrouped: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/leavebalances/grouped',
      tags: ['Leave balance'],
      summary: 'Summed up leave balance total and grouped by',
      description:
        '__Activity name :__ GetLeaveBalancesGroupedByEmployerId <br/>  <br/>  Returns the yearly leave balances total per leave type and total per groupBy\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
        referenceDate: z.iso
          .date()
          .meta({ examples: ['2020-12-31'] })
          .exactOptional(),
        leaveType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ examples: [[1, 15, 99]] }),
            ),
          )
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
        groupBy: z.enum(['Department', 'Function']),
      }),
    ),
  getProvidersEmployersEmployerIdLeavetypes: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/leavetypes',
      tags: ['Leave types'],
      summary: 'List of leave types',
      description:
        '__Activity name :__ GetLeaveTypesByEmployerId\n\nGet a list of all leavetypes for the employer\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdLeavetypesLeaveTypeId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/leavetypes/{leaveTypeId}',
      tags: ['Leave types'],
      summary: 'Details of a leave type',
      description:
        '__Activity name:__ GetLeaveTypeByEmployerIdAndLeaveTypeId\n\nGet the details of a leave type\n',
    })
    .input(z.object({ leaveTypeId: z.uuid(), employerId: z.string() })),
  putProvidersEmployersEmployerIdLeavetypesLeaveTypeId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/{employerId}/leavetypes/{leaveTypeId}',
      tags: ['Leave types'],
      summary: 'Edit the details of a leave type',
      description:
        '__Activity name:__ PutLeaveTypeByEmployerIdAndLeaveTypeId\n\nEdit the details for a leave type\n\n__Metadata :__ There is no metadata endpoint for this resource.\n',
    })
    .input(z.object({ leaveTypeId: z.uuid(), employerId: z.string() })),
  getProvidersEmployersEmployerIdLogo: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/logo',
      tags: ['Employer'],
      summary: 'Logo of an employer',
      description:
        '__Activity name :__ GetEmployerLogoByEmployerId\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer period.\n\nGet the logo of the employer. In case no logo is know the service will return a 404.\n',
    })
    .input(z.object({ employerId: z.uuid() })),
  postProvidersEmployersEmployerIdLogo: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/logo',
      tags: ['Employer'],
      summary: 'Upload a logo for the employer',
      description:
        '__Activity name :__ PostEmployerLogoByEmployerId\n\nUpload a logo for the employer.\n',
    })
    .input(z.object({ employerId: z.uuid() })),
  deleteProvidersEmployersEmployerIdLogo: oc
    .route({
      method: 'DELETE',
      path: '/providers/employers/{employerId}/logo',
      tags: ['Employer'],
      summary: 'Delete the employer logo',
      description:
        '__Activity name:__ DeleteEmployerLogoByEmployerId\n\nDelete the logo of an employer\n',
    })
    .input(z.object({ employerId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getProvidersEmployersEmployerIdLogoVersion: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/logo/{version}',
      tags: ['Employer'],
      summary: 'Logo of an employer',
      description:
        '__Activity name :__ GetEmployerLogoByEmployerId\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer period.\n\nGet the logo of the employer. In case no logo is know the service will return a 404.\n',
    })
    .input(z.object({ employerId: z.uuid(), version: z.uuid() })),
  getProvidersEmployersEmployerIdModules: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/modules',
      tags: ['Modules'],
      summary: 'List of modules enabled for the employer',
      description:
        "__Activity name :__ GetModulesByEmployerId\n\nGet the array of the modules enabled for the specified employer. A module enables a certain functionality for the given employer. These are typically called 'producten' in Loket.\n",
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdNationalholidays: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/nationalholidays',
      tags: ['National holiday'],
      summary: 'List of national holidays',
      description:
        '__Activity name :__ GetNationalHolidaysByEmployerId\n\nGet a list of all national holidays for the employer\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdNationalholidaysNationalHolidayId: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/nationalholidays/{nationalHolidayId}',
      tags: ['National holiday'],
      summary: 'Details of a national holiday',
      description:
        '__Activity name:__ GetNationalHolidaysByEmployerIdAndNationalHolidayId\n\nGet the details of a national holiday\n',
    })
    .input(z.object({ nationalHolidayId: z.uuid(), employerId: z.string() })),
  putProvidersEmployersEmployerIdNationalholidaysNationalHolidayId: oc
    .route({
      method: 'PUT',
      path: '/providers/employers/{employerId}/nationalholidays/{nationalHolidayId}',
      tags: ['National holiday'],
      summary: 'Edit the details of a national holidays',
      description:
        '__Activity name:__ PutNationalHolidayByEmployerIdAndNationalHolidayId\n\nEdit the details for a national holiday\n\n__Metadata :__ There is no metadata endpoint for this resource.\n',
    })
    .input(z.object({ nationalHolidayId: z.uuid(), employerId: z.string() })),
  getProvidersEmployersEmployerIdNotes: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/notes',
      tags: ['Employer notes'],
      summary: 'Get a list of notes for an employer.',
      description:
        '__Activity name :__ GetEmployerNotesByEmployerId\n\nGet a list of notes, available for the user, for the employer. \n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdNotes: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/notes',
      tags: ['Employer notes'],
      summary: 'Add a note for an employer',
      description:
        "__Activity name :__ PostEmployerNoteByEmployerId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\n__Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdNotifications: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/notifications',
      tags: ['Notification'],
      summary: 'Get a list of notifications for an employer.',
      description:
        '__Activity name :__ GetNotificationsByEmployerId\n\nGet a list of unread notifications for an employer\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdPayrolladministrations: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/payrolladministrations',
      tags: ['Payroll administration'],
      summary: 'List of payroll administrations for an employer',
      description:
        '__Activity name :__ GetPayrollAdministrationsByEmployerId\n\nGet a list of all payroll administrations for an employer\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdProforma: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/proforma',
      tags: ['Proforma'],
      summary: 'Get the status of proforma for this employer',
      description:
        '__Activity name :__ GetProformaStatusByEmployerId\n\nGet the status of proforma for this employer\n',
    })
    .input(z.object({ employerId: z.uuid() })),
  postProvidersEmployersEmployerIdProformaInitialize: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/proforma/initialize',
      tags: ['Proforma'],
      summary: 'Initialize the proforma environment',
      description:
        '__Activity name:__ PostInitializeProformaByEmployerId\n\nInitialize a proforma environment (request the copying of data from live to proforma).\n\n__Metadata :__ None\n\n__Defaults :__ None\n',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdProviderlogo: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/providerlogo',
      tags: ['Employer'],
      summary: 'Provider logo',
      description:
        '__Activity name :__ GetProviderLogoByEmployerId\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\nGet the (deviating) provider logo of the employers. In case no logo is know the service will return a 404.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.',
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdProviderlogoVersion: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/providerlogo/{version}',
      tags: ['Employer'],
      summary: 'Provider logo',
      description:
        '__Activity name :__ GetProviderLogoByEmployerId\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\nGet the (deviating) provider logo of the employers. In case no logo is know the service will return a 404.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.',
    })
    .input(z.object({ employerId: z.uuid(), version: z.uuid() })),
  getProvidersEmployersEmployerIdUseraccessibledepartments: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/useraccessibledepartments',
      tags: ['Departments'],
      summary: 'List of user accessible departments',
      description:
        '__Activity name :__ GetUserAccessibleDepartmentsByEmployerId\n\nGet a list of all departments for the employer, which are accesible for the current user. \n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdUsers: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/users',
      tags: ['Employer user'],
      summary: 'List of users for an employer',
      description:
        '__Activity name :__ GetEmployerUsersByEmployerId\n\n\n Get the list of users of the employer\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdUsers: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/users',
      tags: ['Employer user'],
      summary: 'Create an SSO or Azure AD user for an employer',
      description:
        "__Activity name :__ PostEmployerUserByEmployerId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL. \n\nAdd an SSO or Azure AD user for an employer. \n",
      successStatus: 201,
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdUsersDepartments: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/users/departments',
      tags: ['Linked departments'],
      summary: 'Get the list of departments that the user has access to',
      description:
        '__Activity name:__ GetEmployerUsersLinkedDepartmentsByEmployerId\n\nGet the list of departments that the user has access to\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdUsersInvite: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/users/invite',
      tags: ['Employer user'],
      summary: 'Send an invite for an employer user',
      description:
        "__Activity name :__ PostInviteEmployerUserByEmployerId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired via /providers/employers/{employerId}/users/metadata\n\n__Defaults :__ Default values for a new object can be acquired by via /providers/employers/{employerId}/users/defaults\n\nSend an invite to an user for an employer. \n",
      successStatus: 201,
    })
    .input(z.object({ employerId: z.uuid() })),
  postProvidersEmployersEmployerIdUsersLink: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/users/link',
      tags: ['Employer user'],
      summary: 'Link an existing employer user to this employer.',
      description:
        '__Activity name :__ PostLinkExistingUserByEmployerId\n\n__Metadata :__  No metadata endpoint\n\n__Defaults :__ No default values \n\nLink an existing employer user to this employer. \n',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersEmployersEmployerIdUsersUserIdAuthorizations: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/users/{userId}/authorizations',
      tags: ['Employer user authorizations'],
      summary: 'The authorizations for the user',
      description:
        '__Activity name :__ GetEmployerUserAuthorizationsByEmployerIdAndUserId \n\n\n List the available authorizations for the user - employer combination. Note that the employer user can have a different set of authorizations per employer.\n\n\n =============== This endpoint is not yet available ===============\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
        userId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  patchProvidersEmployersEmployerIdUsersUserIdAuthorizations: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/{employerId}/users/{userId}/authorizations',
      tags: ['Employer user authorizations'],
      summary: 'Manage the employer user authorizations',
      description:
        '__Activity name :__ PatchEmployerUserAuthorizationsByUserId\n\nManage the employer user authorizations and `authorizationSet`.\n\n\nOnly the changes supplied are processed existing records not supplied in the request body will be left unchanged.  e.g. If three authorizations are enabled for the user and a patch is performed with in the body one new authorization with the `isEnabled` = true. The result will be that the user has 4 enabled authorizations.\n',
    })
    .input(z.object({ employerId: z.uuid(), userId: z.uuid() })),
  patchProvidersEmployersEmployerIdUsersUserIdDepartments: oc
    .route({
      method: 'PATCH',
      path: '/providers/employers/{employerId}/users/{userId}/departments',
      tags: ['Linked departments'],
      summary: 'Link or unlink departments from an user.',
      description:
        "__Activity name:__ PatchEmployerUserLinkedDepartmentsByEmployerIdAndUserId\n\nThis endpoint enables the user to link or unlink multiple 'linkages' with one call.\n",
    })
    .input(z.object({ employerId: z.uuid(), userId: z.uuid() })),
  getProvidersEmployersEmployerIdWorkflows: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/workflows',
      tags: ['Workflows'],
      summary: 'Workflows for the employer',
      description:
        '__Activity name:__ GetWorkflowsByEmployerId\n    \n\nGet the list of all workflows for an employer. All as in both open as finished workflows are returned.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersEmployersEmployerIdWorkflowtriggermappings: oc
    .route({
      method: 'GET',
      path: '/providers/employers/{employerId}/workflowtriggermappings',
      tags: ['Workflow trigger mapping'],
      summary: 'Workflowtrigger to workflowtemplate mapping',
      description:
        '__Activity name:__ GetWorkflowTriggerMappingsByEmployerId\n    \n\nGet the list workflow triggers that are mapped to a workflowTemplate.  Workflow triggers are triggers that trigger a workflow. With this resource one can manage which trigger will trigger what workflow.\n',
    })
    .input(
      z.object({
        employerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersEmployersEmployerIdWorkflowtriggermappings: oc
    .route({
      method: 'POST',
      path: '/providers/employers/{employerId}/workflowtriggermappings',
      tags: ['Workflow trigger mapping'],
      summary: 'Create a workflow trigger mapping record for an employer',
      description:
        "__Activity name:__ PostWorkflowTriggerMappingByEmployerId\n    \n\nCreate a workflow trigger mapping record for an employer\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n",
      successStatus: 201,
    })
    .input(z.object({ employerId: z.uuid() })),
  getProvidersLeavePoliciesLeavePolicyId: oc
    .route({
      method: 'GET',
      path: '/providers/leavePolicies/{leavePolicyId}',
      tags: ['Provider leave policy'],
      summary: 'A single leave policy',
      description:
        '__Activity name :__ GetProviderLeavePolicyByLeavePolicyId\n\nReturns one leave policy',
    })
    .input(
      z.object({
        leavePolicyId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersLeavePoliciesLeavePolicyIdAgebasedleave: oc
    .route({
      method: 'GET',
      path: '/providers/leavePolicies/{leavePolicyId}/agebasedleave',
      tags: ['Provider leave policy'],
      summary: 'Age based leave',
      description:
        '__Activity name :__ GetProviderAgeBasedLeaveByLeavePolicyId <br/>  <br/>  Returns the age based leave for the given leave policy at provider level.\n',
    })
    .input(
      z.object({
        leavePolicyId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersLeavePoliciesLeavePolicyIdWagebasedleave: oc
    .route({
      method: 'GET',
      path: '/providers/leavePolicies/{leavePolicyId}/wagebasedleave',
      tags: ['Provider leave policy'],
      summary: 'Wage based leave',
      description:
        '__Activity name :__ GetProviderWageBasedLeaveByLeavePolicyId <br/>  <br/>  Returns the wage based leave for the given leave policy at provider level.\n',
    })
    .input(
      z.object({
        leavePolicyId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersLeavePoliciesLeavePolicyIdYearsofservicebasedleave: oc
    .route({
      method: 'GET',
      path: '/providers/leavePolicies/{leavePolicyId}/yearsofservicebasedleave',
      tags: ['Provider leave policy'],
      summary: 'years of service based leave',
      description:
        '__Activity name :__ GetProviderYearsOfServiceBasedLeaveByLeavePolicyId <br/>  <br/>  Returns the years of service based leave for the given leave policy at providerlevel.\n',
    })
    .input(
      z.object({
        leavePolicyId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersNotificationsetsNotificationSetId: oc
    .route({
      method: 'GET',
      path: '/providers/notificationsets/{notificationSetId}',
      tags: ['Notification sets'],
      summary: 'Details of a notification set',
      description:
        '__Activity name :__ GetNotificationSetByNotificationSetId \n\n\n Details of an notification set. \n',
    })
    .input(z.object({ notificationSetId: z.uuid() })),
  getProvidersUsersProviderUserIdConfiguredexternaltenant: oc
    .route({
      method: 'GET',
      path: '/providers/users/{providerUserId}/configuredexternaltenant',
      tags: ['External tenant provider user'],
      summary: 'Configured external tenant for a provider user',
      description:
        '__Activity name :__ GetConfiguredExternalTenantByProviderUserId\n\n\n Get the external tenant that is configured for this specific user. \n',
    })
    .input(
      z.object({
        providerUserId: z.uuid(),
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
      }),
    ),
  patchProvidersUsersProviderUserIdConfiguredexternaltenant: oc
    .route({
      method: 'PATCH',
      path: '/providers/users/{providerUserId}/configuredexternaltenant',
      tags: ['External tenant provider user'],
      summary: 'Add an external tenant for a provider user',
      description:
        '__Activity name :__ PatchConfiguredExternalTenantByProviderUserId\n\n__Metadata :__  N/A.\n\n__Defaults :__ N/A.\n\nModify an external tenant to the list of an configured external tenants for an employer user.\nAn configured external tenant may be removed by sending a request body with both an empty externalTenant object and an empty externalUser object.\n',
      successStatus: 201,
    })
    .input(z.object({ providerUserId: z.uuid() })),
  getProvidersProviderIdApplicationsets: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/applicationsets',
      tags: ['Applicationsets'],
      summary: 'List of applicationsets for a provider',
      description:
        '__Activity name:__ GetApplicationsetsByProviderId\n    \n\nGet the list of Applicationsets for a provider. \n',
    })
    .input(
      z.object({
        providerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersProviderIdApplicationsets: oc
    .route({
      method: 'POST',
      path: '/providers/{providerId}/applicationsets',
      tags: ['Applicationsets'],
      summary: 'Create an applicationset for a provider',
      description:
        '__Activity name:__ PostApplicationSetByProviderId\n    \n\nCreate an applicationset for a provider.\n',
      successStatus: 201,
    })
    .input(z.object({ providerId: z.uuid() })),
  getProvidersProviderIdAuthorizations: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/authorizations',
      tags: ['Authorizations'],
      summary: 'List of authorized activities with regard to the provider',
      description:
        '__Activity name :__ GetAuthorizationsByProviderId\n\n\n\n\nGet the array of activities the user is authenticated for with regard to the specified provider. This endpoint is only accessible for providerusers.\n',
    })
    .input(z.object({ providerId: z.uuid() })),
  getProvidersProviderIdAuthorizationsets: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/authorizationsets',
      tags: ['Authorization sets'],
      summary: 'List of authorization sets',
      description:
        '__Activity name :__ GetAuthorizationSetsByProviderId \n\n\n List the available authorization sets. \n',
    })
    .input(
      z.object({
        providerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersProviderIdBillableitems: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/billableitems',
      tags: ['Billable items'],
      summary: 'List of billable items',
      description:
        '__Activity name :__ GetBillableItemsByProviderId\n\nGet a list of all billable items for the provider. \n',
    })
    .input(
      z.object({
        providerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersProviderIdEmailidentities: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/emailidentities',
      tags: ['EmailIdentities'],
      summary: 'List of EmailIdentities for a provider',
      description:
        '__Activity name:__ GetEmailIdentitiesByProviderId\n    \n\nGet the list of EmailIdentities for a provider. \n',
    })
    .input(
      z.object({
        providerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersProviderIdEmailidentities: oc
    .route({
      method: 'POST',
      path: '/providers/{providerId}/emailidentities',
      tags: ['EmailIdentities'],
      summary: 'Create an EmailIdentity for a provider',
      description:
        '__Activity name:__ PostEmailIdentityByProviderId\n    \n\nCreate an EmailIdentity for a provider.\n',
      successStatus: 201,
    })
    .input(z.object({ providerId: z.uuid() })),
  postProvidersProviderIdEmailidentitiesVerify: oc
    .route({
      method: 'POST',
      path: '/providers/{providerId}/emailidentities/verify',
      tags: ['EmailIdentities'],
      summary: 'Verify an EmailIdentity for a provider',
      description:
        '__Activity name:__ PostVerifyEmailIdentityByProviderId\n    \n\nVerify an EmailIdentity for a provider. The verficationstatus will we saved and used by Loket when sending email. \n',
      successStatus: 201,
      successDescription: 'Verified',
    })
    .input(z.object({ providerId: z.uuid() })),
  getProvidersProviderIdEmailtemplates: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/emailtemplates',
      tags: ['Emailtemplates'],
      summary: 'List email templates for an provider',
      description:
        '__Activity name :__ GetEmailTemplatesByProviderId\n\nGet a list of the email templates for an provider.\n\n__Note:__ Email templates can be defined on employer, provider and loket level. This endpoint returns for each emailtype the email template which is currently in use for the provider.\n',
    })
    .input(
      z.object({
        providerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersProviderIdEmailtemplatesEmailTemplateId: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/emailtemplates/{emailTemplateId}',
      tags: ['Emailtemplates'],
      summary: 'Details of an email template',
      description:
        '__Activity name :__ GetEmailTemplateByProviderIdAndEmailTemplateId\n\nGet the details of an email template. The available email template placeholders can be aquired by adding /metadata to the url.\n',
    })
    .input(
      z.object({
        providerId: z.uuid(),
        emailTemplateId: z.string(),
        emailtemplateId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postProvidersProviderIdEmployers: oc
    .route({
      method: 'POST',
      path: '/providers/{providerId}/employers',
      tags: ['Employer'],
      summary: 'Create an employer',
      description:
        "__Activity name :__ PostEmployerByProviderId\n\nCreate an employee for the provider (administratiekantoor) identified by the given providerId.\nPlease take note of the following; a newly created Employer is not immediately accessible for the user. As this would require adding the Employer to a specific Loket team (which is a separate activity)\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.",
      successStatus: 201,
    })
    .input(z.object({ providerId: z.uuid() })),
  getProvidersProviderIdExternaltenants: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/externaltenants',
      tags: ['External tenant'],
      summary: 'Get available external tenants (provider scope)',
      description:
        '__Activity name:__ GetExternalTenantsByProviderId\n    \n\nGet a list of external tenants that are available within the scope of this provider.\nAn external tenant may be registered for a Loket user, and may be used to login to Loket using Azure Active Directory. \n',
    })
    .input(z.object({ providerId: z.uuid() })),
  getProvidersProviderIdLeavePolicies: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/leavePolicies',
      tags: ['Provider leave policy'],
      summary: 'List of all the leave policies at provider level.',
      description:
        '__Activity name :__ GetProviderLeavePoliciesByProviderId <br/>  <br/>  Returns all the leave policies for the given provider. These leave policies can be used to define a leave policy at employer level.\n',
    })
    .input(
      z.object({
        providerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersProviderIdLogo: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/logo',
      tags: ['Provider'],
      summary: 'Download the provider logo',
      description:
        '__Activity name :__ GetProviderLogo\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n\nGet the logo of the provider of the user. In case no logo is know the service will return a 404.',
    })
    .input(z.object({ providerId: z.uuid() })),
  getProvidersProviderIdLogoVersion: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/logo/{version}',
      tags: ['Provider'],
      summary: 'Download the provider logo',
      description:
        '__Activity name :__ GetProviderLogo\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n\nGet the logo of the provider of the user. In case no logo is know the service will return a 404.',
    })
    .input(z.object({ providerId: z.uuid(), version: z.uuid() })),
  getProvidersProviderIdNotificationsets: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/notificationsets',
      tags: ['Notification sets'],
      summary: 'List of notification sets',
      description:
        '__Activity name :__ GetNotificationSetsByProviderId \n\n\n List the available notification sets. \n',
    })
    .input(
      z.object({
        providerId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getProvidersProviderIdPayrollprocessstatus: oc
    .route({
      method: 'GET',
      path: '/providers/{providerId}/payrollprocessstatus',
      tags: ['Payroll process status'],
      summary: 'Payroll status for each administration.',
      description:
        "__Activity name :__ GetPayrollProcessStatusByProviderId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ The default value for payrollPeriod.payrollPeriodId can be acquired by adding `/defaults' to the POST URL. \n\nReturns an array of objects. Each object contains information about the payroll administration and the payroll processes status.\n",
    })
    .input(
      z.object({
        providerId: z.uuid(),
        payrollPeriodId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getQwoaterEmployers: oc
    .route({
      method: 'GET',
      path: '/qwoater/employers',
      tags: ['Qwoater'],
      summary: 'List of employers using Qwoater',
      description:
        "__Activity name :__ GetQwoaterEmployersByUser\n\nReturns a list of employerIds that have at least one Qwoater product enabled with the corresponding providerId and lastModifiedVersionNumber for the employer.\n\n**What does the 'last modified' version number reflect**\n\nThe sequence number of an employer is a sequential number that reflects whether any changes have occurred in any of its UNDERLYING employments.\n\nMore precisely, it reflects the sequence number after the latest change of any database record that relates to an employment within this employer.   What we consider to be 'underlying' employment data is based on a predefined set of tables, and of course given id.  This predefined set of tables can be found [here](../TablesLastModifiedVersionNumber.xlsx)\n\nThe scope of this predefined set is to represent 'static' employment data (vaste gegevens), and thus excludes payroll period data (variabele gegevens).\n\n**When to use**\n\nThis endpoint is most useful for integrations that regularly synchronize Loket employment data with another system.  As there are no webhooks available, in practice these integrations would need to regularly poll all data to see whether there any changes in the employment data.  The most elementary approach of getting all employment data every time you sync acquires a LOT of calls, in some cases even millions per day.  Even though we can handle quite a lot, this is not always the desired way for both client and server. Hence, this endpoint enables an alternative solution to set up such an integration.\n\n**How to use**\n\nWith every update (including additions and deletions) the version number will increase. I.e. the version number will NEVER decrease over time.  (Please note this is not only true within the context of a single employer (or any other entity) but applies to all changes in the database).\nConsequently, in practice one would use this endpoint to check if any empLoyer version numbers have increased by applying the filter query parameter to the version field, for example `?filter=lastModifiedVersionNumber gt 70429274`.\n\n*Recommended usage*\n\n* Perform your regular synchronization of static employment data\n* Store the highest version number, for which you have now processed all changes. (You may use the following parameter to do this `?orderBy=-lastModifiedVersionNumber` )\n* Next time you want to perform synchronization. Call this endpoint with parameter `?filter=lastModifiedVersionNumber gt {{YourVersionNumber}}`\n* Only get employment information for employers that are included in that filtered list. (exclude all other employers as you already know there have been no changes since the last synchronization)\n",
    })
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getRdwservicesAdditionaltaxliability: oc
    .route({
      method: 'GET',
      path: '/rdwservices/additionaltaxliability',
      tags: ['Fiscal company car'],
      summary: 'Acquire the additional tax liability by the license plate number (company car)',
      description:
        '__Activity name:__ GetAdditionalTaxliabilityByLicensePlateNumber\n\nThis endpoint allows the user to acquire values for specific properties in the company car resource. This endpoint will require a license plate number (vehicle registration number), and will return aggregated data based on its RDW-registration.\n',
    })
    .input(z.object({ licensePlateNumber: z.string() })),
  getUser: oc.route({
    method: 'GET',
    path: '/user',
    tags: ['User'],
    summary: 'Get current user',
    description: '__Activity name:__ GetUserByToken\n    \n\nProperties of the current user.\n',
  }),
  putUser: oc.route({
    method: 'PUT',
    path: '/user',
    tags: ['User'],
    summary: 'Edit current user',
    description:
      '__Activity name:__ PutUserByToken\n    \n\nEdit some of the properties of the current user. Metadata can be acquired by adding /metadata to the path.\n',
  }),
  getUserFiltersettingsEmployerId: oc
    .route({
      method: 'GET',
      path: '/user/filtersettings/{employerId}',
      tags: ['User filter settings'],
      summary: 'Get user filter settings',
      description:
        '__Activity name:__ GetUserFilterSettingsByEmployerId\n    \n\nThe User Filter settings for the current user for the employer. These settings are used by the backend to automaticaly filter the list of employments. \n',
    })
    .input(z.object({ employerId: z.string() })),
  putUserFiltersettingsEmployerId: oc
    .route({
      method: 'PUT',
      path: '/user/filtersettings/{employerId}',
      tags: ['User filter settings'],
      summary: 'Edit the user filter settings',
      description:
        '__Activity name:__ PutUserFilterSettingsByEmployerId\n    \n\nEdit the filter settings for the current user for the employer.\n\nMetadata can be acquired by adding /metadata to the path.\n',
    })
    .input(z.object({ employerId: z.string() })),
  getUserPhoto: oc.route({
    method: 'GET',
    path: '/user/photo',
    tags: ['User'],
    summary: 'Photo of an user',
    description:
      '__Activity name :__ GetUserPhotoByToken\n\nPhoto of the user to use as an avatar/profile picture\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n',
  }),
  postUserPhoto: oc.route({
    method: 'POST',
    path: '/user/photo',
    tags: ['User'],
    summary: 'Post user photo',
    description:
      '__Activity name :__ PostUserPhotoByToken\n\nPhoto of the user to use as an avatar/profile picture\n',
  }),
  deleteUserPhoto: oc
    .route({
      method: 'DELETE',
      path: '/user/photo',
      tags: ['User'],
      summary: 'Delete user photo',
      description:
        '__Activity name :__ DeleteUserPhotoByToken\n\nPhoto of the user to use as an avatar/profile picture\n',
    })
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  putUsersApplicationsetsApplicationSetId: oc
    .route({
      method: 'PUT',
      path: '/users/applicationsets/{applicationSetId}',
      tags: ['Applicationsets'],
      summary: 'Edit the details of an applicationset for a user',
      description:
        '__Activity name:__ PutUserApplicationSetByApplicationSetId\n\n\n Edit the details for an applicationset.\n',
    })
    .input(z.object({ applicationSetId: z.uuid() })),
  deleteUsersApplicationsetsApplicationSetId: oc
    .route({
      method: 'DELETE',
      path: '/users/applicationsets/{applicationSetId}',
      tags: ['Applicationsets'],
      summary: 'Delete a specific applicationset for a user',
      description:
        '__Activity name:__ DeleteUserApplicationSetByApplicationSetId\n\nDelete an applicationset for the user\n',
    })
    .input(z.object({ applicationSetId: z.uuid() }))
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
                      .meta({
                        description: 'Describes the message',
                        examples: ['Invalid value for <field>'],
                      })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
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
                        examples: ['BrokenBusinessRule'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description: 'a broken business rule indacateds that the given payload is not valide',
            }),
        ),
        z.object({ content: z.object({}).exactOptional() }),
      ),
    ),
  getUsersInitiatedworkflows: oc
    .route({
      method: 'GET',
      path: '/users/initiatedworkflows',
      tags: ['Workflows'],
      summary: 'Workflows initiated by the user',
      description:
        '__Activity name:__ GetInitiatedWorkflowsByBearerToken\n    \n\nGet the workflows that are initiated by the user.\n',
    })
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getUsersIntegrations: oc.route({
    method: 'GET',
    path: '/users/integrations',
    tags: ['User'],
    summary: 'List of all the integrations for the logon user',
    description:
      '__Activity name:__ GetIntegrationsByBearerToken\n    \n\nList of all the integrations for the logon user\n',
  }),
  getUsersUserIdApplicationsets: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/applicationsets',
      tags: ['Applicationsets'],
      summary: 'List of applicationsets for a user',
      description:
        '__Activity name:__ GetApplicationsetsByUserId\n    \n\nGet the list of Applicationsets for a user. \n',
    })
    .input(
      z.object({
        userId: z.uuid(),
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  postUsersUserIdApplicationsets: oc
    .route({
      method: 'POST',
      path: '/users/{userId}/applicationsets',
      tags: ['Applicationsets'],
      summary: 'Create an applicationset for a user',
      description:
        '__Activity name:__ PostApplicationSetByUserId\n    \n\nCreate an applicationset for a user.\n',
      successStatus: 201,
    })
    .input(z.object({ userId: z.uuid() })),
  getUsersUserIdYourcampusurl: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/yourcampusurl',
      tags: ['Employee benefits'],
      summary: 'Get Yourcampus URL for a user',
      description:
        '__Activity name :__ GetYourcampusUrlByUserId\n\nGet a URL to access the Yourcampus portal for a user\n',
    })
    .input(z.object({ userId: z.uuid() })),
  getWageprojectionCladataCollectiveLaborAgreementId: oc
    .route({
      method: 'GET',
      path: '/wageprojection/cladata/{collectiveLaborAgreementId}',
      tags: ['Wage projection'],
      summary: 'Wage projection Collective labor agreements defaults',
      description:
        '__Activity name :__ GetClaDataForWageProjectionByCollectiveLaborAgreementId\n\nGet de configuration of a specific Collective labor agreement. This configuration (data) can then be used (as input) to perform a wage calculation or wage projection with.\n',
    })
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
  getWageprojectionCollectivelaboragreements: oc
    .route({
      method: 'GET',
      path: '/wageprojection/collectivelaboragreements',
      tags: ['Wage projection'],
      summary: 'List of collective labor agreements (CLA)',
      description:
        '__Activity name :__ GetCollectiveLaborAgreementsByUserId\n\nGet a list of all collective labor agreements (CLA) accessible to the current user\n',
    })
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
}
