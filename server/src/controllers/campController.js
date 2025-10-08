import Camp from '../models/Camp.js';

// 모든 캠프 조회
export const getAllCamps = async (req, res, next) => {
  try {
    const { status, location, consultant } = req.query;
    const filters = {};

    if (status) filters.status = status;
    if (location) filters.location = location;
    if (consultant) filters.consultant = consultant;

    const camps = await Camp.findAll(filters);

    res.json({
      success: true,
      data: camps,
      count: camps.length
    });
  } catch (error) {
    next(error);
  }
};

// 특정 캠프 조회
export const getCampById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const camp = await Camp.findById(id);

    if (!camp) {
      return res.status(404).json({
        success: false,
        error: '캠프를 찾을 수 없습니다.',
        statusCode: 404
      });
    }

    res.json({
      success: true,
      data: camp
    });
  } catch (error) {
    next(error);
  }
};

// 캠프 생성
export const createCamp = async (req, res, next) => {
  try {
    const campData = req.body;

    // 필수 필드 검증
    const requiredFields = ['name', 'location', 'target', 'period', 'price', 'consultant'];
    const missingFields = requiredFields.filter(field => !campData[field]);

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        error: `필수 필드가 누락되었습니다: ${missingFields.join(', ')}`,
        statusCode: 400
      });
    }

    const camp = await Camp.create(campData);

    res.status(201).json({
      success: true,
      data: camp,
      message: '캠프가 성공적으로 등록되었습니다.'
    });
  } catch (error) {
    next(error);
  }
};

// 캠프 수정
export const updateCamp = async (req, res, next) => {
  try {
    const { id } = req.params;
    const campData = req.body;

    // 캠프 존재 여부 확인
    const existingCamp = await Camp.findById(id);
    if (!existingCamp) {
      return res.status(404).json({
        success: false,
        error: '캠프를 찾을 수 없습니다.',
        statusCode: 404
      });
    }

    // 캠프 수정
    const updatedCamp = await Camp.update(id, campData);

    res.json({
      success: true,
      data: updatedCamp,
      message: '캠프 정보가 성공적으로 수정되었습니다.'
    });
  } catch (error) {
    next(error);
  }
};

// 캠프 삭제
export const deleteCamp = async (req, res, next) => {
  try {
    const { id } = req.params;

    // 캠프 존재 여부 확인
    const existingCamp = await Camp.findById(id);
    if (!existingCamp) {
      return res.status(404).json({
        success: false,
        error: '캠프를 찾을 수 없습니다.',
        statusCode: 404
      });
    }

    await Camp.delete(id);

    res.json({
      success: true,
      message: '캠프가 성공적으로 삭제되었습니다.'
    });
  } catch (error) {
    next(error);
  }
};
