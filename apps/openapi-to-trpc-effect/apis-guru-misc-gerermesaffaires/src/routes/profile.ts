import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const profileRouter = t.router({
  getProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Contract: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['member'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Birth: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
              Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['19800101'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['94000'] }),
              ),
            }),
          ),
          BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
          PrivateSpaceId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PFJAOJHFA'] }),
          ),
          Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
          Status: Schema.optionalKey(
            Schema.Literals(['validated', 'not validated']).annotate({
              jsonSchemaExamples: ['Person'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Birth: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
              Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['19800101'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['94000'] }),
              ),
            }),
          ),
          BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
          ),
          FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
          IDFile: Schema.optionalKey(
            Schema.Struct({
              Content64Encoded: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PIHFPAH20FBIA='] }),
              ),
              Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id.png'] })),
            }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
          Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Birth: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
              Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['19800101'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['94000'] }),
              ),
            }),
          ),
          BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
          ),
          FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
          IDFile: Schema.optionalKey(
            Schema.Struct({
              Content64Encoded: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PIHFPAH20FBIA='] }),
              ),
              Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id.png'] })),
            }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
          Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProfileEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
            ),
          }),
          Schema.Struct({
            Email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
            ),
            EmailCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1256'] })),
            SMSCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FAHF'] })),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProfileIdFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Contract: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['member'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Birth: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
              Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['19800101'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['94000'] }),
              ),
            }),
          ),
          BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
          IDFile: Schema.optionalKey(
            Schema.Struct({
              Content64Encoded: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PKDJFAJAFA'] }),
              ),
            }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
          PrivateSpaceId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PFJAOJHFA'] }),
          ),
          Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
          Status: Schema.optionalKey(
            Schema.Literals(['validated', 'not validated']).annotate({
              jsonSchemaExamples: ['Person'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProfileMobile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Mobile: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [33606060606] }),
            ),
          }),
          Schema.Struct({
            Mobile: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [33606060606] }),
            ),
            Password: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['azerty'] }),
            ),
            SMSCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FAHF'] })),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
