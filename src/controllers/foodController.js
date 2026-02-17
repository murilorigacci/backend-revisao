import * as model from '../models/foodModel.js';
import {
    validateFoodData,
    validateId,
    validatePrice,
    validateCategory,
    validateAvailable,
    getValidCategories,
} from '../utils/validations.js';

export const getAll = async (req, res) => {
    try {
        const food = await model.findAll(req.query);

        if (!food || food.length === 0) {
            return res.status(200).json({
                message: 'Nenhuma comida encontrada.',
            });
        }
        res.json(food);
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar comida' });
    }
};

export const create = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados da comida!',
            });
        }

        const { nome, descricao, categoria, preco, available } = req.body;

        // Validar todos os dados
        const validation = validateFoodData({ nome, descricao, categoria, preco, available });
        if (!validation.valid) {
            return res.status(400).json({ error: validation.error });
        }

        // Converter valores e preparar dados
        const availableValue = available !== undefined ? validateAvailable(available).value : true;

        const data = await model.create({
            nome: nome.trim(),
            descricao: descricao.trim(),
            categoria,
            preco: parseFloat(preco),
            available: availableValue,
        });

        res.status(201).json({
            message: 'Comida cadastrada com sucesso!',
            data,
        });
    } catch (error) {
        console.error('Erro ao criar:', error);
        res.status(500).json({ error: 'Erro interno no servidor ao salvar a comida.' });
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;

        // Validar ID
        const idValidation = validateId(id);
        if (!idValidation.valid) {
            return res.status(400).json({ error: idValidation.error });
        }

        const data = await model.findById(id);
        if (!data) {
            return res.status(404).json({ error: 'Comida não encontrada.' });
        }
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar comida' });
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados a atualizar!',
            });
        }

        // Validar ID
        const idValidation = validateId(id);
        if (!idValidation.valid) {
            return res.status(400).json({ error: idValidation.error });
        }

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Comida não encontrada para atualizar.' });
        }

        // Preparar dados para atualização
        const updateData = {};

        if (req.body.nome !== undefined) {
            if (typeof req.body.nome !== 'string' || req.body.nome.trim() === '') {
                return res.status(400).json({ error: 'O nome deve ser uma string não vazia!' });
            }
            updateData.nome = req.body.nome.trim();
        }

        if (req.body.descricao !== undefined) {
            if (typeof req.body.descricao !== 'string' || req.body.descricao.trim() === '') {
                return res.status(400).json({ error: 'A descrição deve ser uma string não vazia!' });
            }
            updateData.descricao = req.body.descricao.trim();
        }

        if (req.body.preco !== undefined) {
            const priceValidation = validatePrice(req.body.preco);
            if (!priceValidation.valid) {
                return res.status(400).json({ error: priceValidation.error });
            }
            updateData.preco = parseFloat(req.body.preco);
        }

        if (req.body.categoria !== undefined) {
            const categoryValidation = validateCategory(req.body.categoria);
            if (!categoryValidation.valid) {
                return res.status(400).json({ error: categoryValidation.error });
            }
            updateData.categoria = req.body.categoria;
        }

        if (req.body.available !== undefined) {
            const availableValidation = validateAvailable(req.body.available);
            if (!availableValidation.valid) {
                return res.status(400).json({ error: availableValidation.error });
            }
            updateData.available = availableValidation.value;
        }

        const data = await model.update(id, updateData);
        res.json({
            message: `A comida "${data.nome}" foi atualizada com sucesso!`,
            data,
        });
    } catch (error) {
        console.error('Erro ao atualizar:', error);
        res.status(500).json({ error: 'Erro ao atualizar comida' });
    }
};

export const remove = async (req, res) => {
    try {
        const { id } = req.params;

        // Validar ID
        const idValidation = validateId(id);
        if (!idValidation.valid) {
            return res.status(400).json({ error: idValidation.error });
        }

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Comida não encontrada para deletar.' });
        }

        await model.remove(id);
        res.json({
            message: `A comida "${exists.nome}" foi deletada com sucesso!`,
            deletado: exists,
        });
    } catch (error) {
        console.error('Erro ao deletar:', error);
        res.status(500).json({ error: 'Erro ao deletar comida' });
    }
};