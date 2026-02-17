import prisma from '../utils/prismaClient.js';

export const create = async (data) => {
    return await prisma.food.create({ data });
};

export const findAll = async (filters = {}) => {
    const { nome, categoria, available } = filters;
    const where = {};

    // Filtro por nome (busca parcial, case-insensitive)
    if (nome && nome.trim() !== '') {
        where.nome = { contains: nome, mode: 'insensitive' };
    }

    // Filtro por categoria (busca exata, case-insensitive)
    if (categoria && categoria.trim() !== '') {
        where.categoria = { contains: categoria, mode: 'insensitive' };
    }

    // Filtro por disponibilidade
    if (available !== undefined && available !== null && available !== '') {
        // Converter string para booleano
        let isAvailable;
        if (typeof available === 'boolean') {
            isAvailable = available;
        } else if (typeof available === 'string') {
            const lower = available.toLowerCase();
            isAvailable = lower === 'true' || lower === '1' || lower === 'yes';
        } else {
            isAvailable = Boolean(available);
        }
        where.available = isAvailable;
    }

    return await prisma.food.findMany({
        where,
        orderBy: { createdAt: 'desc' },
    });
};

export const findById = async (id) => {
    return await prisma.food.findUnique({
        where: { id: parseInt(id) },
    });
};

export const update = async (id, data) => {
    return await prisma.food.update({
        where: { id: parseInt(id) },
        data,
    });
};

export const remove = async (id) => {
    return await prisma.food.delete({
        where: { id: parseInt(id) },
    });
};