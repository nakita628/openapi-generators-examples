import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const hubRouter = t.router({
  getHubBusinessGroupsIdMenus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Id: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Menus: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Class: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Customer'] }),
                ),
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['/F/Piozhgzihgiahgoi'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] }),
                ),
              }),
            ),
          ),
          SpaceId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PFHIAH4684'] }),
          ),
          SpaceName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          AddContractAllowed: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.Struct({
            Content64Encoded: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Document'] }),
            ),
          }),
          Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubMenus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Menus: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Class: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Customer'] }),
                ),
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['/F/Piozhgzihgiahgoi'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] }),
                ),
              }),
            ),
          ),
          SpaceId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PFHIAH4684'] }),
          ),
          SpaceName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubMenusAll: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BusinessGroup: Schema.optionalKey(
            Schema.Struct({
              Id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Piozhgzihgiahgoi'] }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['My BusinessGroup'] }),
              ),
            }),
          ),
          Menus: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Class: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Customer'] }),
                ),
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['/F/Piozhgzihgiahgoi'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] }),
                ),
              }),
            ),
          ),
          SpaceId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PFHIAH4684'] }),
          ),
          SpaceName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubPayslips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          AddContractAllowed: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.Struct({
            Content64Encoded: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Document'] }),
            ),
          }),
          Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubSpacesSpaceIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.Struct({
            Content64Encoded: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Document'] }),
            ),
          }),
          Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubSpacesSpaceIdMenus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Folders: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PIHDOIAH81'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] }),
                ),
              }),
            ),
          ),
          Workbooks: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['customer'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubSpacesSpaceIdPayslips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.Struct({
            Content64Encoded: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Document'] }),
            ),
          }),
          Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
