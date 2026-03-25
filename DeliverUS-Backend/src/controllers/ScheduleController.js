import { Schedule } from '../models/models.js'

const indexRestaurant = async function (req, res) {
  try {
    const horario = await Schedule.findAll({
      where: { restaurantId: req.params.restaurantId }
    })
    res.json(horario)
  } catch (err) {
    res.status(500).send(err)
  }
}

const create = async function (req, res) {
  const newHorario = Schedule.build(req.body)
  try {
    newHorario.restaurantId = req.params.restaurantId
    const horario = await newHorario.save()
    res.json(horario)
  } catch (err) {
    res.status(500).send(err)
  }
}

const update = async function (req, res) {
  try {
    const updatedHorario = await Schedule.findByPk(req.params.scheduleId)
    await updatedHorario.update(req.body)
    res.json(updatedHorario)
  } catch (err) {
    res.status(500).send(err)
  }
}

const destroy = async function (req, res) {
  try {
    const result = await Schedule.destroy({ where: { id: req.params.scheduleId } })
    let message = ''
    if (result === 1) {
      message = 'Sucessfuly deleted schedule id.' + req.params.scheduleId
    } else {
      message = 'Could not delete schedule.'
    }
    res.json(message)
  } catch (err) {
    res.status(500).send(err)
  }
}

const ScheduleController = {
  indexRestaurant,
  create,
  update,
  destroy
}

export default ScheduleController
