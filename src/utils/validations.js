// Categorias válidas
const VALID_CATEGORIES = ['Lanche', 'Pizza', 'Prato Principal', 'Salada', 'Sobremesa', 'Bebida', 'Acompanhamento'];

/**
 * Valida se todos os campos obrigatórios estão presentes
 * @param {Object} data - Dados da comida
 * @returns {Object} { valid: boolean, error: string|null }
 */
export const validateRequiredFields = (data) => {
    const { nome, descricao, preco, categoria } = data;

    if (!nome || typeof nome !== 'string' || nome.trim() === '') {
        return { valid: false, error: 'O nome (nome) é obrigatório e deve ser uma string!' };
    }

    if (!descricao || typeof descricao !== 'string' || descricao.trim() === '') {
        return { valid: false, error: 'A descrição (descricao) é obrigatória e deve ser uma string!' };
    }

    if (preco === undefined || preco === null || preco === '') {
        return { valid: false, error: 'O preço (preco) é obrigatório!' };
    }

    if (!categoria || typeof categoria !== 'string' || categoria.trim() === '') {
        return { valid: false, error: 'A categoria (categoria) é obrigatória e deve ser uma string!' };
    }

    return { valid: true, error: null };
};

/**
 * Valida se o preço é um número positivo válido
 * @param {number|string} preco - Preço a validar
 * @returns {Object} { valid: boolean, error: string|null }
 */
export const validatePrice = (preco) => {
    const price = typeof preco === 'string' ? parseFloat(preco) : preco;

    if (isNaN(price)) {
        return { valid: false, error: 'O preço deve ser um número válido!' };
    }

    if (price <= 0) {
        return { valid: false, error: 'O preço deve ser um número positivo (maior que 0)!' };
    }

    if (!Number.isFinite(price)) {
        return { valid: false, error: 'O preço deve ser um número finito!' };
    }

    return { valid: true, error: null };
};

/**
 * Valida se a categoria é válida
 * @param {string} categoria - Categoria a validar
 * @returns {Object} { valid: boolean, error: string|null }
 */
export const validateCategory = (categoria) => {
    if (!categoria || typeof categoria !== 'string') {
        return { valid: false, error: 'A categoria deve ser uma string!' };
    }

    if (!VALID_CATEGORIES.includes(categoria)) {
        return {
            valid: false,
            error: `Categoria inválida. Categorias válidas: ${VALID_CATEGORIES.join(', ')}`,
        };
    }

    return { valid: true, error: null };
};

/**
 * Valida se o ID é um número válido
 * @param {string|number} id - ID a validar
 * @returns {Object} { valid: boolean, error: string|null }
 */
export const validateId = (id) => {
    const numId = parseInt(id);

    if (isNaN(numId)) {
        return { valid: false, error: 'O ID enviado não é um número válido.' };
    }

    if (numId <= 0) {
        return { valid: false, error: 'O ID deve ser um número positivo.' };
    }

    return { valid: true, error: null };
};

/**
 * Valida se a disponibilidade é um booleano válido
 * @param {boolean|string} available - Disponibilidade a validar
 * @returns {Object} { valid: boolean, value: boolean|null, error: string|null }
 */
export const validateAvailable = (available) => {
    if (available === undefined || available === null) {
        return { valid: true, value: true, error: null };
    }

    if (typeof available === 'boolean') {
        return { valid: true, value: available, error: null };
    }

    if (typeof available === 'string') {
        const lower = available.toLowerCase();
        if (lower === 'true' || lower === '1') {
            return { valid: true, value: true, error: null };
        }
        if (lower === 'false' || lower === '0') {
            return { valid: true, value: false, error: null };
        }
    }

    return { valid: false, value: null, error: 'A disponibilidade deve ser um booleano (true/false)!' };
};

/**
 * Valida dados para criação de comida
 * @param {Object} data - Dados da comida
 * @returns {Object} { valid: boolean, error: string|null }
 */
export const validateFoodData = (data) => {
    // Validar campos obrigatórios
    const fieldsValidation = validateRequiredFields(data);
    if (!fieldsValidation.valid) {
        return fieldsValidation;
    }

    // Validar preço
    const priceValidation = validatePrice(data.preco);
    if (!priceValidation.valid) {
        return priceValidation;
    }

    // Validar categoria
    const categoryValidation = validateCategory(data.categoria);
    if (!categoryValidation.valid) {
        return categoryValidation;
    }

    // Validar disponibilidade se fornecida
    if (data.available !== undefined) {
        const availableValidation = validateAvailable(data.available);
        if (!availableValidation.valid) {
            return availableValidation;
        }
    }

    return { valid: true, error: null };
};

/**
 * Retorna as categorias válidas
 * @returns {Array} Array de categorias válidas
 */
export const getValidCategories = () => {
    return VALID_CATEGORIES;
};
