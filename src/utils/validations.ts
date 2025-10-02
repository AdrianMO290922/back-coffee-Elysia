// Utilidades para manejo de errores de validación

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface ValidationResponse {
  success: false;
  error: string;
  code: string;
  validation_errors: ValidationError[];
}

export interface SuccessResponse<T = any> {
  success: true;
  message: string;
  data?: T;
}

export const createValidationError = (
  field: string, 
  message: string, 
  code: string = 'VALIDATION_ERROR'
): ValidationError => ({
  field,
  message,
  code
});

export const createValidationResponse = (
  errors: ValidationError[],
  mainMessage: string = 'Datos de validación incompletos o incorrectos'
): ValidationResponse => ({
  success: false,
  error: mainMessage,
  code: 'VALIDATION_ERROR',
  validation_errors: errors
});

export const createSuccessResponse = <T>(
  message: string,
  data?: T
): SuccessResponse<T> => ({
  success: true,
  message,
  data
});

// Códigos de error estándar
export const ErrorCodes = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  REQUIRED_FIELD: 'REQUIRED_FIELD',
  INVALID_TYPE: 'INVALID_TYPE',
  INVALID_FORMAT: 'INVALID_FORMAT',
  NOT_FOUND: 'NOT_FOUND',
  UNAUTHORIZED: 'UNAUTHORIZED',
  SERVER_ERROR: 'SERVER_ERROR'
} as const;

// Función para validar campos requeridos
export const validateRequiredFields = (
  body: Record<string, any>,
  requiredFields: Array<{ field: string; type: string }>
): ValidationError[] => {
  const errors: ValidationError[] = [];
  
  for (const { field, type } of requiredFields) {
    if (body[field] === undefined || body[field] === null) {
      errors.push(createValidationError(
        field,
        `El campo '${field}' es requerido`,
        ErrorCodes.REQUIRED_FIELD
      ));
    } else if (type === 'string' && typeof body[field] !== 'string') {
      errors.push(createValidationError(
        field,
        `El campo '${field}' debe ser de tipo string`,
        ErrorCodes.INVALID_TYPE
      ));
    } else if (type === 'number' && typeof body[field] !== 'number') {
      errors.push(createValidationError(
        field,
        `El campo '${field}' debe ser de tipo number`,
        ErrorCodes.INVALID_TYPE
      ));
    }
  }
  
  return errors;
}; 