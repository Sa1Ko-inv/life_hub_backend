import {
   registerDecorator,
   ValidationArguments,
   ValidationOptions,
   ValidatorConstraint,
   ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'isMatching', async: false })
export class IsMatchingConstraint implements ValidatorConstraintInterface {
   public validate(value: unknown, args: ValidationArguments) {
      const [relatedPropertyName] = args.constraints; // достаёт слово 'password' (это деструктуризация массива).
      const relatedValue = (args.object as Record<string, unknown>)[relatedPropertyName]; // то же самое, что object['password'], то есть достаёт значение соседнего поля: "abc12345".
      return value === relatedValue; // сравнивает "abc12346" и "abc12345" и даёт false.
   }

   public defaultMessage(args: ValidationArguments): string {
      const [relatedPropertyName] = args.constraints;
      return `Значение не совпадает с полем ${relatedPropertyName}`;
   }
}

export function isMatching(property: string, validationOptions?: ValidationOptions) {
   return (object: object, propertyName: string) => {
      registerDecorator({
         target: object.constructor, // класс, в котором стоит поле (RegisterDto)
         propertyName, // имя поля ('passwordRepeat')
         options: validationOptions, // твой message
         constraints: [property], // что запомнить: ['password']
         validator: IsMatchingConstraint, // какой класс будет проверять
      });
   };
}
