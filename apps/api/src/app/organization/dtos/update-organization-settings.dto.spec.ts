import { expect } from 'chai';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { UpdateOrganizationSettingsDto } from './update-organization-settings.dto';

async function validateTargetLocales(targetLocales: unknown) {
  return validate(plainToInstance(UpdateOrganizationSettingsDto, { targetLocales }));
}

describe('UpdateOrganizationSettingsDto targetLocales', () => {
  it('should accept supported locales', async () => {
    expect(await validateTargetLocales(['en_US', 'es_ES'])).to.be.empty;
  });

  it('should reject an unsupported locale and name it in the error', async () => {
    const errors = await validateTargetLocales(['en_US', 'banana']);

    expect(errors).to.have.lengthOf(1);
    expect(errors[0].constraints?.isValidLocale).to.contain("targetLocales 'banana' is not supported");
  });

  it('should reject a non-string item', async () => {
    expect(await validateTargetLocales(['en_US', 42])).to.have.lengthOf(1);
  });
});
